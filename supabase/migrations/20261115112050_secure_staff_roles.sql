
create table if not exists public.staff_roles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role text not null check (role in ('owner','admin','staff')),
  active boolean not null default true,
  created_at timestamptz not null default now()
);
alter table public.staff_roles enable row level security;
revoke all on public.staff_roles from anon, authenticated;
grant select on public.staff_roles to authenticated;

create or replace function public.is_website_staff()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.staff_roles r
    where r.user_id = (select auth.uid())
      and r.active = true
      and r.role in ('owner','admin','staff')
  );
$$;
revoke all on function public.is_website_staff() from public;
grant execute on function public.is_website_staff() to authenticated;

drop policy if exists "Staff manage carriers" on public.carriers;
create policy "Staff manage carriers" on public.carriers for all to authenticated
using (public.is_website_staff()) with check (public.is_website_staff());
drop policy if exists "Staff manage agents" on public.agents;
create policy "Staff manage agents" on public.agents for all to authenticated
using (public.is_website_staff()) with check (public.is_website_staff());
drop policy if exists "Staff manage agent licenses" on public.agent_licenses;
create policy "Staff manage agent licenses" on public.agent_licenses for all to authenticated
using (public.is_website_staff()) with check (public.is_website_staff());
drop policy if exists "Staff manage appointments" on public.appointments;
create policy "Staff manage appointments" on public.appointments for all to authenticated
using (public.is_website_staff()) with check (public.is_website_staff());
drop policy if exists "Staff manage inquiries" on public.inquiries;
create policy "Staff manage inquiries" on public.inquiries for all to authenticated
using (public.is_website_staff()) with check (public.is_website_staff());
;
