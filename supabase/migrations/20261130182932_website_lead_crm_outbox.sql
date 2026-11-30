-- Preserve public submissions in the website database and track a retryable CRM outbox.
-- Existing rows are marked not_applicable so historical inquiries are not bulk-imported.

begin;

alter table public.inquiries
  add column if not exists contact_consent_text text,
  add column if not exists crm_sync_submission_id uuid,
  add column if not exists crm_sync_status text not null default 'not_applicable',
  add column if not exists crm_sync_attempts integer not null default 0,
  add column if not exists crm_sync_last_error text,
  add column if not exists crm_sync_updated_at timestamptz;

alter table public.appointments
  add column if not exists contact_consent_text text,
  add column if not exists crm_sync_submission_id uuid,
  add column if not exists crm_sync_status text not null default 'not_applicable',
  add column if not exists crm_sync_attempts integer not null default 0,
  add column if not exists crm_sync_last_error text,
  add column if not exists crm_sync_updated_at timestamptz;

do $$
begin
  if not exists (
    select 1 from pg_constraint
    where conname = 'inquiries_crm_sync_status_check'
      and conrelid = 'public.inquiries'::regclass
  ) then
    alter table public.inquiries add constraint inquiries_crm_sync_status_check
      check (crm_sync_status in ('not_applicable','pending','synced','failed'));
  end if;
  if not exists (
    select 1 from pg_constraint
    where conname = 'appointments_crm_sync_status_check'
      and conrelid = 'public.appointments'::regclass
  ) then
    alter table public.appointments add constraint appointments_crm_sync_status_check
      check (crm_sync_status in ('not_applicable','pending','synced','failed'));
  end if;
  if not exists (
    select 1 from pg_constraint
    where conname = 'inquiries_crm_sync_attempts_nonnegative'
      and conrelid = 'public.inquiries'::regclass
  ) then
    alter table public.inquiries add constraint inquiries_crm_sync_attempts_nonnegative
      check (crm_sync_attempts >= 0);
  end if;
  if not exists (
    select 1 from pg_constraint
    where conname = 'appointments_crm_sync_attempts_nonnegative'
      and conrelid = 'public.appointments'::regclass
  ) then
    alter table public.appointments add constraint appointments_crm_sync_attempts_nonnegative
      check (crm_sync_attempts >= 0);
  end if;
end $$;

create unique index if not exists inquiries_crm_sync_submission_id_uidx
  on public.inquiries (crm_sync_submission_id)
  where crm_sync_submission_id is not null;

create unique index if not exists appointments_crm_sync_submission_id_uidx
  on public.appointments (crm_sync_submission_id)
  where crm_sync_submission_id is not null;

create index if not exists inquiries_crm_sync_pending_idx
  on public.inquiries (created_at)
  where crm_sync_status = 'pending';

create index if not exists appointments_crm_sync_pending_idx
  on public.appointments (created_at)
  where crm_sync_status = 'pending';

comment on column public.inquiries.contact_consent_text is
  'Exact public-form contact-consent wording recorded at submission; not general marketing consent.';
comment on column public.appointments.contact_consent_text is
  'Exact public-form appointment contact-consent wording recorded at submission; not general marketing consent.';
comment on column public.inquiries.crm_sync_submission_id is
  'Unique website-side idempotency key used for secure delivery into the separate CRM project.';
comment on column public.appointments.crm_sync_submission_id is
  'Unique website-side idempotency key used for secure delivery into the separate CRM project.';

commit;;
