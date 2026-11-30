drop policy if exists "Users can read their own staff role" on public.staff_roles;
create policy "Users can read their own staff role" on public.staff_roles
for select to authenticated using (user_id = (select auth.uid()));;
