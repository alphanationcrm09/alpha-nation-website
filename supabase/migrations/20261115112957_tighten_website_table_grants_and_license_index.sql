
-- Least-privilege grants for the public website API.
revoke all privileges on table
  public.carriers,
  public.agents,
  public.agent_licenses,
  public.appointments,
  public.inquiries,
  public.staff_roles
from anon, authenticated;

-- Public users may only submit requests and read active carrier records
-- (RLS policies continue to enforce row-level restrictions).
grant insert on table public.appointments, public.inquiries to anon;
grant select on table public.carriers to anon;

-- Signed-in users receive only the table operations needed by the admin UI.
-- RLS policies still require an active website staff role for management data.
grant select, insert, update, delete on table
  public.carriers,
  public.agents,
  public.agent_licenses,
  public.appointments,
  public.inquiries
to authenticated;

-- Staff can read only their own staff_roles row under the existing RLS policy.
grant select on table public.staff_roles to authenticated;

-- Cover the carrier foreign key used by agent license records.
create index if not exists agent_licenses_carrier_id_idx
  on public.agent_licenses (carrier_id);
;
