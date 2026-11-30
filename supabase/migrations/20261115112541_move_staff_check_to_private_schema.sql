
create schema if not exists private;
revoke all on schema private from public, anon;
grant usage on schema private to authenticated;
create or replace function private.is_website_staff()
returns boolean language sql stable security definer set search_path = ''
as $$
 select exists (
  select 1 from public.staff_roles r
  where r.user_id = (select auth.uid())
    and r.active = true
    and r.role in ('owner','admin','staff')
 );
$$;
revoke all on function private.is_website_staff() from public, anon;
grant execute on function private.is_website_staff() to authenticated;
drop policy if exists "Staff manage carriers" on public.carriers;
create policy "Staff manage carriers" on public.carriers for all to authenticated using (private.is_website_staff()) with check (private.is_website_staff());
drop policy if exists "Staff manage agents" on public.agents;
create policy "Staff manage agents" on public.agents for all to authenticated using (private.is_website_staff()) with check (private.is_website_staff());
drop policy if exists "Staff manage agent licenses" on public.agent_licenses;
create policy "Staff manage agent licenses" on public.agent_licenses for all to authenticated using (private.is_website_staff()) with check (private.is_website_staff());
drop policy if exists "Staff manage appointments" on public.appointments;
create policy "Staff manage appointments" on public.appointments for all to authenticated using (private.is_website_staff()) with check (private.is_website_staff());
drop policy if exists "Staff manage inquiries" on public.inquiries;
create policy "Staff manage inquiries" on public.inquiries for all to authenticated using (private.is_website_staff()) with check (private.is_website_staff());
drop function if exists public.is_website_staff();
;
