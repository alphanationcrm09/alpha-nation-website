-- Store the license lines that were checked for each agent/state record.
-- An agent cannot be marked active without at least one verified line for every assigned state.

begin;

alter table public.agent_licenses
  add column if not exists lines_of_authority text[] not null default '{}';

do $$
begin
  if not exists (
    select 1 from pg_constraint
    where conname = 'agent_licenses_lines_of_authority_allowed'
      and conrelid = 'public.agent_licenses'::regclass
  ) then
    alter table public.agent_licenses add constraint agent_licenses_lines_of_authority_allowed
      check (lines_of_authority <@ array['life','health','property_casualty','personal_lines']::text[]);
  end if;
  if not exists (
    select 1 from pg_constraint
    where conname = 'agent_licenses_verified_requires_line'
      and conrelid = 'public.agent_licenses'::regclass
  ) then
    alter table public.agent_licenses add constraint agent_licenses_verified_requires_line
      check (verification_status <> 'verified' or cardinality(lines_of_authority) > 0);
  end if;
end $$;

comment on column public.agent_licenses.lines_of_authority is
  'Lines checked against the official state license record. Used for product-to-agent routing; never inferred from a state alone.';

commit;
