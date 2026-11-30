alter table public.appointments add column if not exists city text;
alter table public.appointments add column if not exists preferred_date date;
alter table public.appointments add column if not exists preferred_time text;;
