-- Store separate optional permission for a referral partner to respond to a specific request.
-- Historical records default to no referral consent and are not routed to partners.

begin;

alter table public.inquiries
  add column if not exists referral_consent boolean not null default false,
  add column if not exists referral_consent_at timestamptz,
  add column if not exists referral_consent_text text,
  add column if not exists referral_consent_source text;

alter table public.appointments
  add column if not exists referral_consent boolean not null default false,
  add column if not exists referral_consent_at timestamptz,
  add column if not exists referral_consent_text text,
  add column if not exists referral_consent_source text;

do $$
begin
  if not exists (select 1 from pg_constraint where conname='inquiries_referral_consent_evidence_check' and conrelid='public.inquiries'::regclass) then
    alter table public.inquiries add constraint inquiries_referral_consent_evidence_check
      check (
        (referral_consent = false and referral_consent_at is null and referral_consent_text is null and referral_consent_source is null)
        or
        (referral_consent = true and referral_consent_at is not null and referral_consent_text is not null and referral_consent_source = 'public_inquiry_form')
      );
  end if;
  if not exists (select 1 from pg_constraint where conname='appointments_referral_consent_evidence_check' and conrelid='public.appointments'::regclass) then
    alter table public.appointments add constraint appointments_referral_consent_evidence_check
      check (
        (referral_consent = false and referral_consent_at is null and referral_consent_text is null and referral_consent_source is null)
        or
        (referral_consent = true and referral_consent_at is not null and referral_consent_text is not null and referral_consent_source = 'public_appointment_form')
      );
  end if;
end $$;

comment on column public.inquiries.referral_consent is
  'Optional permission to share this inquiry with a participating professional, agency or service provider for this request only.';
comment on column public.appointments.referral_consent is
  'Optional permission to share this appointment request with a participating professional, agency or service provider for this request only.';

commit;
