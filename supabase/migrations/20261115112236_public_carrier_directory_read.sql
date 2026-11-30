drop policy if exists "Public can view active carriers" on public.carriers;
create policy "Public can view active carriers" on public.carriers
for select to anon, authenticated using (status = 'active');;
