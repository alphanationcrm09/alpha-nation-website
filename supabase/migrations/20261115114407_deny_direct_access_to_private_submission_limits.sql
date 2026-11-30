
drop policy if exists "deny direct access to website submission limits" on private.website_submission_limits;
create policy "deny direct access to website submission limits"
on private.website_submission_limits
for all
to public
using (false)
with check (false);
;
