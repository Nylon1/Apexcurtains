-- Customer intake and commercial progress share one staff-only record.
create table public.apex_customer_enquiries (
 id uuid primary key, reference text not null unique,
 version integer not null default 1 check(version>0), data jsonb not null check(jsonb_typeof(data)='object'),
 atelier_job_id uuid unique references public.apex_atelier_jobs(id),
 created_by uuid not null references auth.users(id), updated_by uuid not null references auth.users(id),
 created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create index on public.apex_customer_enquiries(updated_at desc,id);
create table public.apex_customer_history (
 enquiry_id uuid not null references public.apex_customer_enquiries(id), version integer not null,
 data jsonb not null, atelier_job_id uuid, changed_by uuid not null references auth.users(id), changed_at timestamptz not null default now(),
 primary key(enquiry_id,version)
);
alter table public.apex_customer_enquiries enable row level security;
alter table public.apex_customer_history enable row level security;
revoke all on public.apex_customer_enquiries,public.apex_customer_history from anon,authenticated,service_role;
grant select on public.apex_customer_enquiries,public.apex_customer_history to authenticated;
grant select,insert,update on public.apex_customer_enquiries to service_role;
grant select,insert on public.apex_customer_history to service_role;
create policy "Staff read customer intake" on public.apex_customer_enquiries for select to authenticated using (exists(select 1 from public.apex_atelier_staff where user_id=(select auth.uid())));
create policy "Staff read customer history" on public.apex_customer_history for select to authenticated using (exists(select 1 from public.apex_atelier_staff where user_id=(select auth.uid())));
create function public.apex_customer_history_record() returns trigger language plpgsql security invoker set search_path='' as $$
begin
 insert into public.apex_customer_history(enquiry_id,version,data,atelier_job_id,changed_by)
 values(new.id,new.version,new.data,new.atelier_job_id,new.updated_by);
 return new;
end $$;
create trigger customer_history after insert or update on public.apex_customer_enquiries for each row execute function public.apex_customer_history_record();
revoke all on function public.apex_customer_history_record() from public,anon,authenticated;
grant execute on function public.apex_customer_history_record() to service_role;

create function public.apex_customer_save(p_id uuid,p_version integer,p_data jsonb,p_actor uuid)
returns jsonb language plpgsql security invoker set search_path='' as $$
declare r public.apex_customer_enquiries; j public.apex_atelier_jobs;
begin
 if not exists(select 1 from public.apex_atelier_staff where user_id=p_actor) then raise exception 'Staff access required'; end if;
 if p_version=0 then
  insert into public.apex_customer_enquiries(id,reference,data,created_by,updated_by)
  values(p_id,'ENQ-'||upper(p_id::text),p_data,p_actor,p_actor) on conflict(id) do nothing;
  select * into r from public.apex_customer_enquiries where id=p_id for update;
  if r.version<>1 or r.created_by<>p_actor or r.data<>p_data then return jsonb_build_object('conflict',true); end if;
  return to_jsonb(r);
 end if;
 select * into r from public.apex_customer_enquiries where id=p_id for update;
 if not found or r.version<>p_version then return jsonb_build_object('conflict',true); end if;
 -- Update current drafts only. Approved revisions and completed jobs remain intact.
 if r.atelier_job_id is not null then
  select * into j from public.apex_atelier_jobs where id=r.atelier_job_id for update;
  if j.status='draft' then
   update public.apex_atelier_jobs set data=j.data||jsonb_build_object(
    'title',p_data->>'title','customerName',p_data->>'customerName','customerEmail',p_data->>'customerEmail',
    'phone',p_data->>'phone','address',p_data->>'address','surveyor',p_data->>'surveyor',
    'surveyDate',case when p_data->>'bookingStatus' in ('Confirmed','Completed') then p_data->>'bookingDate' else '' end,
    'surveyTime',case when p_data->>'bookingStatus' in ('Confirmed','Completed') then p_data->>'bookingTime' else '' end,
    'accessNotes',p_data->>'accessNotes'),version=j.version+1,updated_at=now() where id=j.id;
  end if;
 end if;
 update public.apex_customer_enquiries set data=p_data,version=version+1,updated_by=p_actor,updated_at=now() where id=p_id returning * into r;
 return to_jsonb(r);
end $$;
revoke all on function public.apex_customer_save(uuid,integer,jsonb,uuid) from public,anon,authenticated;
grant execute on function public.apex_customer_save(uuid,integer,jsonb,uuid) to service_role;

create function public.apex_customer_create_atelier(p_id uuid,p_version integer,p_actor uuid,p_job_id uuid,p_job_data jsonb)
returns jsonb language plpgsql security invoker set search_path='' as $$
declare r public.apex_customer_enquiries;
begin
 if not exists(select 1 from public.apex_atelier_staff where user_id=p_actor) then raise exception 'Staff access required'; end if;
 select * into r from public.apex_customer_enquiries where id=p_id for update;
 if not found then return jsonb_build_object('missing',true); end if;
 -- A repeated request returns the original link instead of making a second job.
 if r.atelier_job_id is not null then return to_jsonb(r); end if;
 if r.version<>p_version then return jsonb_build_object('conflict',true); end if;
 insert into public.apex_atelier_jobs(id,reference,data,created_by)
 values(p_job_id,'APX-'||upper(p_job_id::text),p_job_data,p_actor);
 update public.apex_customer_enquiries set atelier_job_id=p_job_id,version=version+1,updated_by=p_actor,updated_at=now() where id=p_id returning * into r;
 return to_jsonb(r);
end $$;
revoke all on function public.apex_customer_create_atelier(uuid,integer,uuid,uuid,jsonb) from public,anon,authenticated;
grant execute on function public.apex_customer_create_atelier(uuid,integer,uuid,uuid,jsonb) to service_role;
