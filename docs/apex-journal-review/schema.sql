-- Review DDL only. Not applied to any connected database.
-- Bootstrap named Journal roles separately after business authorisation.
create table public.apex_journal_members (
  user_id uuid primary key references public.apex_atelier_staff(user_id) on delete cascade,
  roles text[] not null check (roles <@ array['editor','technical','publisher']::text[] and cardinality(roles)>0)
);
create table public.apex_journal_drafts (
  id uuid primary key,
  topic_ref text not null unique,
  version integer not null check(version>0),
  data jsonb not null check(jsonb_typeof(data)='object'),
  updated_at timestamptz not null default now(),
  updated_by uuid not null references public.apex_journal_members(user_id),
  advice_post_id bigint,
  check ((data->>'id')::uuid=id and (data->>'version')::integer=version)
);
create index apex_journal_draft_status on public.apex_journal_drafts ((data->>'status'), updated_at desc);
create index apex_journal_draft_window on public.apex_journal_drafts ((data->>'windowId'), updated_at desc);
create table public.apex_journal_events (
  id bigint generated always as identity primary key,
  draft_id uuid references public.apex_journal_drafts(id),
  actor uuid not null references public.apex_journal_members(user_id),
  event text not null,
  at timestamptz not null default now(),
  detail jsonb not null default '{}'::jsonb
);
create index apex_journal_event_feed on public.apex_journal_events(at desc,id desc);
create table public.apex_journal_queue (
  id uuid primary key,
  draft_id uuid not null references public.apex_journal_drafts(id),
  key text not null,
  article_ref text not null,
  channel text not null,
  scheduled_at timestamptz not null,
  state text not null check(state in ('planned','blocked','reconciliation-required','published','cancelled')),
  data jsonb not null,
  created_by uuid not null references public.apex_journal_members(user_id)
);
create unique index apex_journal_queue_dedupe on public.apex_journal_queue(key) where state <> 'cancelled';
create unique index apex_journal_external_post on public.apex_journal_queue(channel,(data->>'externalUrl')) where data->>'externalUrl' is not null;
create index apex_journal_queue_calendar on public.apex_journal_queue(scheduled_at,state);
create index apex_journal_repromotion on public.apex_journal_queue(article_ref,channel,scheduled_at);
create table public.apex_journal_metrics (
  id uuid primary key,
  article_ref text not null,
  source text not null,
  period_start date not null,
  period_end date not null check(period_end >= period_start),
  data jsonb not null,
  recorded_by uuid not null references public.apex_journal_members(user_id),
  unique(article_ref,source,period_start,period_end)
);
create table public.apex_journal_knowledge (
  id uuid primary key,
  dimension text not null,
  label text not null,
  status text not null check(status in ('candidate','verified','retired')),
  data jsonb not null,
  source_url text,
  revision integer not null default 1,
  reviewed_by uuid references public.apex_journal_members(user_id),
  reviewed_at timestamptz,
  check(status <> 'verified' or (reviewed_by is not null and reviewed_at is not null and source_url is not null and source_url like 'https://%'))
);
create index apex_journal_knowledge_lookup on public.apex_journal_knowledge(dimension,status,label);
create table public.apex_journal_relationships (
  from_id uuid not null references public.apex_journal_knowledge(id),
  to_id uuid not null references public.apex_journal_knowledge(id),
  relationship text not null,
  evidence text not null,
  primary key(from_id,to_id,relationship)
);
create table public.apex_journal_assets (
  id uuid primary key,
  src text not null,
  kind text not null check(kind in ('genuine','concept','illustration','video')),
  source_ref text not null,
  rights_status text not null check(rights_status in ('unconfirmed','approved','restricted')),
  rights_evidence text,
  data jsonb not null,
  approved_by uuid references public.apex_journal_members(user_id),
  check(rights_status <> 'approved' or (approved_by is not null and rights_evidence is not null and length(rights_evidence)>10))
);

-- No anonymous access. Writes use the staff- and role-checked application API.
do $$ declare t text; begin
  foreach t in array array['apex_journal_members','apex_journal_drafts','apex_journal_events','apex_journal_queue','apex_journal_metrics','apex_journal_knowledge','apex_journal_relationships','apex_journal_assets'] loop
    execute format('alter table public.%I enable row level security',t);
    execute format('revoke all on public.%I from anon, authenticated',t);
    execute format('grant all on public.%I to service_role',t);
  end loop;
end $$;
grant usage,select on sequence public.apex_journal_events_id_seq to service_role;

-- Compare-and-swap and audit event are one transaction, including concurrent reviews.
create function public.apex_journal_mutate(p_data jsonb,p_expected integer,p_actor uuid,p_event text)
returns jsonb language plpgsql security invoker set search_path=public as $$
declare saved uuid;
begin
  if not exists(select 1 from apex_journal_members where user_id=p_actor) then raise exception 'Journal membership required'; end if;
  if p_expected=0 then
    insert into apex_journal_drafts(id,topic_ref,version,data,updated_by)
    values((p_data->>'id')::uuid,p_data->>'topicRef',(p_data->>'version')::integer,p_data,p_actor) returning id into saved;
  else
    update apex_journal_drafts set version=(p_data->>'version')::integer,data=p_data,updated_at=now(),updated_by=p_actor
    where id=(p_data->>'id')::uuid and version=p_expected returning id into saved;
    if saved is null then raise exception 'Revision conflict' using errcode='40001'; end if;
  end if;
  insert into apex_journal_events(draft_id,actor,event,detail) values(saved,p_actor,p_event,jsonb_build_object('revision',p_data->'revision','version',p_data->'version'));
  return p_data;
end $$;
revoke all on function public.apex_journal_mutate(jsonb,integer,uuid,text) from public,anon,authenticated;
grant execute on function public.apex_journal_mutate(jsonb,integer,uuid,text) to service_role;

create function public.apex_journal_plan(p_data jsonb,p_actor uuid)
returns jsonb language plpgsql security invoker set search_path=public as $$
declare current_data jsonb;
begin
  select data into current_data from apex_journal_drafts where id=(p_data->>'draftId')::uuid for update;
  if current_data is null or current_data->>'revision' <> p_data->>'revision' then raise exception 'Revision conflict' using errcode='40001'; end if;
  if exists(select 1 from apex_journal_queue where article_ref=p_data->>'articleRef' and channel=p_data->>'channel' and state <> 'cancelled' and abs(extract(epoch from scheduled_at-(p_data->>'scheduledAt')::timestamptz)) < 2592000) then raise exception 'Repromotion requires calendar review' using errcode='23505'; end if;
  insert into apex_journal_queue(id,draft_id,key,article_ref,channel,scheduled_at,state,data,created_by)
  values((p_data->>'id')::uuid,(p_data->>'draftId')::uuid,p_data->>'key',p_data->>'articleRef',p_data->>'channel',(p_data->>'scheduledAt')::timestamptz,p_data->>'state',p_data,p_actor);
  insert into apex_journal_events(draft_id,actor,event,detail) values((p_data->>'draftId')::uuid,p_actor,'publishing-slot-planned',jsonb_build_object('queueId',p_data->>'id','state',p_data->>'state'));
  return p_data;
end $$;
revoke all on function public.apex_journal_plan(jsonb,uuid) from public,anon,authenticated;
grant execute on function public.apex_journal_plan(jsonb,uuid) to service_role;
