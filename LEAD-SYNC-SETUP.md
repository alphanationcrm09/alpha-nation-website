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

## Current production verification — 2 December 2026

- CRM Edge Function `website-lead-intake` is active at version 8. It verifies HMAC signatures and does not accept browser-supplied agent assignments.
- Main website Worker `alpha-ins` is deployed. Its CRM-sync, Turnstile, Supabase and retry secrets are present in Cloudflare.
- Retry Worker `alpha-nation-lead-sync-retry` is deployed with its five-minute Cron trigger and required bearer secret.
- Website database: 5 inquiries and 3 appointments are marked `synced`; 4 historical rows in each table are `not_applicable`; no rows are pending.
- CRM database: 6 website leads were created and 2 website requests were linked to existing leads.
- Public `/api/states` returns 50 U.S. states; the website database has 51 active service-state records.
- Invalid Turnstile tokens were rejected with HTTP 403 by both inquiry and appointment endpoints. These negative tests created no records.
- No synthetic or dummy leads were inserted into production during this verification.
- All incoming CRM leads remain unassigned. Sales qualification happens during the human follow-up call. Five agent profiles remain pending verification and no license records are present, so licensed referral routing is not enabled.

A fresh successful form submission was not created as part of this verification. Existing synced production records confirm that the website-to-CRM path has previously delivered submissions; do not create dummy production leads to test it.

## Remaining operational setup

- Owner email alerts are not enabled. Resend currently has no verified sending domain; add a domain owned by Alpha Nation, verify its DNS records, then configure the Resend sender and Worker secrets if email notifications are required.
- Legal approval of the privacy, terms, referral and telemarketing consent wording remains a business/counsel decision.
- Never paste secret values into source files, GitHub, chat or logs.
