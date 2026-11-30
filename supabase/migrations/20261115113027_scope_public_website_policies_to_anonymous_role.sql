
drop policy if exists "Public submit appointments" on public.appointments;
create policy "Public submit appointments"
on public.appointments for insert to anon
with check (contact_consent = true);

drop policy if exists "Public submit inquiries" on public.inquiries;
create policy "Public submit inquiries"
on public.inquiries for insert to anon
with check (contact_consent = true);

drop policy if exists "Public can view active carriers" on public.carriers;
create policy "Public can view active carriers"
on public.carriers for select to anon
using (status = 'active');
;
