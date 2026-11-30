-- Existing Advice CMS only. No Media Studio tables or storage activation.
-- Keep the existing published-reader policy and all write policies unchanged.
drop policy "advice posts read" on public.advice_posts;
create policy "Admin can read advice posts" on public.advice_posts
for select to authenticated
using (auth.email() = 'hmaliks924@gmail.com'::text);
