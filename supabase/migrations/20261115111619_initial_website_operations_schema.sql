
create extension if not exists pgcrypto;

create table if not exists public.carriers (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  display_name text,
  website_url text,
  status text not null default 'active' check (status in ('active','inactive','pending_verification')),
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.agents (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text,
  phone text,
  status text not null default 'pending_verification' check (status in ('active','inactive','pending_verification')),
  states text[] not null default '{}',
  work_days text[] not null default '{}',
  start_time time,
  end_time time,
  timezone text,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.agent_licenses (
  id uuid primary key default gen_random_uuid(),
  agent_id uuid not null references public.agents(id) on delete cascade,
  state_code char(2) not null,
  npn text,
  license_number text,
  carrier_id uuid references public.carriers(id) on delete set null,
  verification_status text not null default 'unverified' check (verification_status in ('unverified','pending','verified','expired','rejected')),
  verified_at timestamptz,
  expires_at date,
  notes text,
  created_at timestamptz not null default now(),
  unique(agent_id, state_code, carrier_id)
);

create table if not exists public.appointments (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  phone text not null,
  email text,
  state_code char(2) not null,
  zip_code text not null,
  residential_address text not null,
  insurance_type text not null,
  preferred_at timestamptz,
  customer_timezone text,
  source text,
  contact_consent boolean not null default false,
  marketing_consent boolean not null default false,
  application_consent boolean not null default false,
  assigned_agent_id uuid references public.agents(id) on delete set null,
  status text not null default 'new' check (status in ('new','contacted','scheduled','confirmed','completed','reschedule_requested','cancellation_requested','cancelled','no_show')),
  internal_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  phone text not null,
  email text,
  state_code char(2),
  zip_code text,
  inquiry_type text not null,
  message text,
  source text,
  contact_consent boolean not null default false,
  status text not null default 'new' check (status in ('new','in_progress','responded','closed')),
  internal_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists appointments_created_at_idx on public.appointments(created_at desc);
create index if not exists appointments_status_idx on public.appointments(status);
create index if not exists appointments_assigned_agent_idx on public.appointments(assigned_agent_id);
create index if not exists inquiries_created_at_idx on public.inquiries(created_at desc);
create index if not exists agents_status_idx on public.agents(status);
create index if not exists agent_licenses_state_idx on public.agent_licenses(state_code);

alter table public.carriers enable row level security;
alter table public.agents enable row level security;
alter table public.agent_licenses enable row level security;
alter table public.appointments enable row level security;
alter table public.inquiries enable row level security;

drop policy if exists "Staff manage carriers" on public.carriers;
create policy "Staff manage carriers" on public.carriers
for all to authenticated
using ((auth.jwt() -> 'app_metadata' ->> 'role') in ('owner','admin','staff'))
with check ((auth.jwt() -> 'app_metadata' ->> 'role') in ('owner','admin','staff'));

drop policy if exists "Staff manage agents" on public.agents;
create policy "Staff manage agents" on public.agents
for all to authenticated
using ((auth.jwt() -> 'app_metadata' ->> 'role') in ('owner','admin','staff'))
with check ((auth.jwt() -> 'app_metadata' ->> 'role') in ('owner','admin','staff'));

drop policy if exists "Staff manage agent licenses" on public.agent_licenses;
create policy "Staff manage agent licenses" on public.agent_licenses
for all to authenticated
using ((auth.jwt() -> 'app_metadata' ->> 'role') in ('owner','admin','staff'))
with check ((auth.jwt() -> 'app_metadata' ->> 'role') in ('owner','admin','staff'));

drop policy if exists "Public submit appointments" on public.appointments;
create policy "Public submit appointments" on public.appointments
for insert to anon, authenticated
with check (contact_consent = true);

drop policy if exists "Staff manage appointments" on public.appointments;
create policy "Staff manage appointments" on public.appointments
for all to authenticated
using ((auth.jwt() -> 'app_metadata' ->> 'role') in ('owner','admin','staff'))
with check ((auth.jwt() -> 'app_metadata' ->> 'role') in ('owner','admin','staff'));

drop policy if exists "Public submit inquiries" on public.inquiries;
create policy "Public submit inquiries" on public.inquiries
for insert to anon, authenticated
with check (contact_consent = true);

drop policy if exists "Staff manage inquiries" on public.inquiries;
create policy "Staff manage inquiries" on public.inquiries
for all to authenticated
using ((auth.jwt() -> 'app_metadata' ->> 'role') in ('owner','admin','staff'))
with check ((auth.jwt() -> 'app_metadata' ->> 'role') in ('owner','admin','staff'));

grant insert on public.appointments, public.inquiries to anon, authenticated;
grant select, insert, update, delete on public.carriers, public.agents, public.agent_licenses to authenticated;
grant select, insert, update, delete on public.appointments, public.inquiries to authenticated;

insert into public.carriers (name, display_name, status) values
('Transamerica','Transamerica','active'),
('American Amicable','American Amicable (AMAM)','active'),
('Aetna','Aetna','active'),
('GTL','GTL','active'),
('Americo','Americo','active'),
('Foresters Financial','Foresters Financial','active'),
('Mutual of Omaha','Mutual of Omaha (MOO)','active'),
('CICA Life','CICA Life','active'),
('Corebridge Financial','Corebridge Financial (formerly AIG)','active'),
('Gerber Life','Gerber Life','active'),
('Royal Neighbors of America','Royal Neighbors of America (RNA)','active'),
('Baltimore Life','Baltimore Life','active'),
('Illinois Mutual','Illinois Mutual','active'),
('Sentinel Security Life','Sentinel Security Life','active'),
('Fidelity Life','Fidelity Life','active'),
('Cigna','Cigna','active')
on conflict (name) do nothing;
;
