-- Restrict agent profile and license registry management to AAL2 owners/admins.
-- Public intake uses the service role; browser sessions must not expose license numbers to ordinary staff.

begin;

create or replace function private.is_website_admin()
returns boolean
language sql
stable
security invoker
set search_path = ''
as $$
  select coalesce((select auth.jwt() ->> 'aal') = 'aal2', false)
    and exists (
      select 1
      from public.staff_roles as sr
      where sr.user_id = (select auth.uid())
        and sr.active is true
        and sr.role in ('owner', 'admin')
    );
$$;

revoke all on function private.is_website_admin() from public, anon;
grant execute on function private.is_website_admin() to authenticated;

drop policy if exists "Staff manage agents" on public.agents;
drop policy if exists "Staff manage agent licenses" on public.agent_licenses;

create policy "Admins manage agents"
  on public.agents for all to authenticated
  using (private.is_website_admin())
  with check (private.is_website_admin());

create policy "Admins manage agent licenses"
  on public.agent_licenses for all to authenticated
  using (private.is_website_admin())
  with check (private.is_website_admin());

commit;
