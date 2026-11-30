# Alpha Nation website-to-CRM lead sync setup

This integration is fail-closed. The CRM Edge Function rejects requests until the shared HMAC secret is configured. Do not paste secrets into chat, source files, GitHub commits, screenshots, or logs.

## Required secrets

Generate two different random values, each at least 32 bytes. On the Windows machine, Python is available:

```powershell
python -c "import secrets; print(secrets.token_hex(32))"
```

Run it twice and keep the values in a password manager or another approved secret store.

### 1. Supabase CRM project

Project: `yzhtisfmlowkcvavgsxd`

In Supabase Dashboard → Project Settings → Edge Functions → Secrets, add:

- `WEBSITE_TO_CRM_SECRET`: the first random value.

The `website-lead-intake` Edge Function is already deployed with JWT gateway verification disabled because it verifies the HMAC signature itself. It must remain fail-closed.

### 2. Main website Worker

Worker: `alpha-ins`

In Cloudflare Dashboard → Workers & Pages → `alpha-ins` → Settings → Variables and Secrets, add:

- `WEBSITE_TO_CRM_SECRET`: exactly the same first value used in the CRM project.
- `LEAD_SYNC_CRON_SECRET`: the second random value.

The website Worker already has the CRM intake URL configured as a non-secret variable:

`https://yzhtisfmlowkcvavgsxd.supabase.co/functions/v1/website-lead-intake`

Do not replace the existing Supabase or Turnstile secrets.

### 3. Retry Worker

From the website repository root, authenticate Wrangler with the Alpha Nation Cloudflare account and deploy:

```powershell
npx wrangler deploy --config lead-sync-worker/wrangler.jsonc
```

Worker name: `alpha-nation-lead-sync-retry`

Set these values in the retry Worker:

- `WEBSITE_LEAD_SYNC_CRON_SECRET`: exactly the same second value used as `LEAD_SYNC_CRON_SECRET` on the main `alpha-ins` Worker.

The retry URL is already set as a non-secret variable in `lead-sync-worker/wrangler.jsonc`.

The scheduled trigger runs every five minutes. It retries only website submissions whose `crm_sync_status` is `pending`.

## Consent and routing rules

- Required contact consent is limited to the specific inquiry or appointment.
- Referral sharing is a separate optional checkbox. If it is not selected, the lead remains in the internal CRM with `referral_consent=false` and is not eligible for partner handoff.
- `marketing_consent` is always false in this integration. These checkboxes do not authorize unrelated marketing or automated marketing calls/texts.
- Medicare, ACA, debt-settlement and solar requests remain in human compliance review.
- `intake_complete` means the form and consent evidence passed validation. It is not a coverage decision, eligibility determination or proof that an agent is licensed.

## Agent licensing gate

The website currently has five agent profiles, all in `pending_verification`, and zero license records. The owner/admin-only registry now captures each state's NPN, license number, expiry date and verified lines of authority. Both the admin API and direct database policies require an active owner/admin account with AAL2. Do not enable assignment for an agent until each assigned state has a current verified license record and the matching line of authority. A state in an agent profile alone is not proof of an active license. Life products require a verified life line; auto and home require a verified property/casualty line. Medicare, ACA, debt settlement and solar remain in human review.

## Safe activation test

Do not create dummy leads in production. After the secrets are configured and the website Worker is deployed, verify the integration using a controlled test environment or an explicitly authorized real inquiry. Confirm:

1. Website submission is stored.
2. The website outbox changes from `pending` to `synced`.
3. The CRM lead has the matching `website_submission_id`.
4. Contact consent and referral consent are stored separately.
5. A submission without referral consent is not handed to a partner.
6. Retry requests without the cron bearer secret return HTTP 401.

The website and CRM migrations are already applied. The CRM Edge Function is deployed. The website application and retry Worker still require deployment after secrets are configured.