# Alpha Nation — Cloudflare Workers deployment

This project uses the OpenNext Cloudflare adapter. It is a Next.js server-rendered app with API routes and cookie-based Supabase sessions, so deploy it to **Cloudflare Workers**, not as a static Cloudflare Pages export. The public hostname will be a `workers.dev` hostname unless a custom domain is connected.

## 1. Install and verify locally

Use Node.js 22 or newer and npm.

```bash
cp .env.local.example .env.local
cp .dev.vars.example .dev.vars
npm install
npm run build
npm run preview
```

Fill in `.env.local` and `.dev.vars` before testing forms. Never commit either file. Use a local Turnstile widget configured for `localhost` or use Cloudflare preview after deployment.

## 2. Required Cloudflare values

Set public build variables in **Workers Builds → Build variables and secrets**. Set the same public values as Worker runtime variables where required. `NEXT_PUBLIC_` values used directly in client components must be present at build time. The appointment form now retrieves the Turnstile site key from `/api/public-config` at runtime, so its Worker runtime variable is authoritative and a stale/missing build-time value will not hide the widget.

**Build variables:**

| Name | Value |
|---|---|
| `NODE_VERSION` | `22.16.0` |
| `NEXTJS_ENV` | `production` |
| `NEXT_PUBLIC_SITE_URL` | Actual production HTTPS URL |
| `NEXT_PUBLIC_SUPABASE_URL` | `https://fyndiedplgyiowqvkfsk.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Supabase publishable key |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Turnstile site key for the exact production hostname |

**Worker runtime variables:**

| Name | Value |
|---|---|
| `NEXTJS_ENV` | `production` |
| `NEXT_PUBLIC_SUPABASE_URL` | Same project URL as the build variable |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Same publishable key as the build variable |
| `TURNSTILE_ALLOWED_HOSTNAMES` | Exact hostname(s), comma-separated, no scheme or path |
| `WEBSITE_TO_CRM_URL` | `https://yzhtisfmlowkcvavgsxd.supabase.co/functions/v1/website-lead-intake` |

**Worker runtime secrets:**

| Name | Value |
|---|---|
| `SUPABASE_SECRET_KEY` | Supabase `sb_secret_` key; server runtime only. Legacy `SUPABASE_SERVICE_ROLE_KEY` is supported as a fallback. |
| `TURNSTILE_SECRET_KEY` | Cloudflare Turnstile secret; server runtime only |
| `RESEND_API_KEY` | Resend API key used only by server routes for lead alerts |
| `RESEND_FROM_EMAIL` | Verified sender address in your Resend domain |
| `LEAD_NOTIFICATION_EMAIL` | Owner notification destination; defaults to `aalphanation@gmail.com` |
| `WEBSITE_TO_CRM_SECRET` | Shared HMAC secret used only by the website server to sign CRM lead submissions; the same value is stored in the CRM Edge Function |
| `LEAD_SYNC_CRON_SECRET` | Shared bearer secret used by the scheduled retry Worker and the private website retry endpoint |

Never use a `NEXT_PUBLIC_` prefix for any secret. Email alerts require a verified Resend sender and the three email variables above. Customer requests remain visible in the secure admin panel even when email delivery is not configured. Do not paste secrets into GitHub, source files, chat, or screenshots. The secret key is not required during the Next.js browser bundle build; it is used only by server routes at runtime.

## 2A. Website-to-CRM lead delivery

The website stores new inquiries and appointment requests first, then signs a server-to-server request to the CRM Edge Function. The CRM verifies the HMAC timestamp and signature, validates the exact contact-consent wording, separately validates optional referral-sharing consent, and records the website submission UUID to prevent duplicates. A visitor can submit without referral consent; that request remains in the internal CRM and is not shared with a partner. `intake_complete` means the basic contact, campaign and required-consent checks passed; it is an intake receipt status only, not sales qualification, coverage eligibility, underwriting or proof of agent licensing. The public website cannot assign an agent from browser-supplied identity data. New CRM leads remain `unassigned`; the sales team reviews and qualifies the consumer during the follow-up call. Any later referral or agent assignment must use a separate trusted CRM workflow with verified state licensing and matching lines of authority. Medicare, ACA, debt-settlement and solar remain in human compliance review.

The website's `crm_sync_status` fields form a pending outbox. If CRM delivery is temporarily unavailable, the website keeps the request and the scheduled `alpha-nation-lead-sync-retry` Worker calls the private retry route every five minutes. Historical website records are `not_applicable` and are not bulk-imported. The required contact checkbox is separate from the optional referral checkbox; marketing consent remains false and no automated marketing calls or texts are authorized by either checkbox.

Before enabling production delivery:
1. Apply the CRM and Website lead-sync migrations.
2. Deploy `website-lead-intake` in the CRM project with platform JWT verification disabled; the function validates the HMAC signature itself.
3. Set `WEBSITE_TO_CRM_SECRET` in the CRM Edge Function.
4. Set the same `WEBSITE_TO_CRM_SECRET` and `LEAD_SYNC_CRON_SECRET` on the `alpha-ins` Worker.
5. Set the retry URL and matching `LEAD_SYNC_CRON_SECRET` on the retry Worker as documented in `lead-sync-worker/README.md`.
6. Verify the full submission flow in an isolated test environment. Do not insert dummy leads into production; use an explicitly approved real inquiry only when a production acceptance test is required.

`WEBSITE_TO_CRM_URL` is a non-secret runtime variable. Secret values must be configured in Cloudflare and Supabase secret managers; do not place them in this repository or chat.

## 3. Supabase setup

1. Run all five security SQL files listed in `SUPABASE-ADMIN-SETUP.md` in the website Supabase project's SQL Editor.
2. In Supabase Authentication, create the owner user and run `supabase/setup_owner.sql`.
3. Keep public sign-ups disabled.
4. Sign in at `/admin/login`, enroll TOTP at `/admin/security`, and test signing out and signing in again. Admin access remains blocked until AAL2 is verified.
5. Confirm the Supabase secret key is entered only as a Cloudflare Worker runtime secret. Prefer the modern `sb_secret_` key.

These SQL files remove direct anonymous INSERT permission on appointment and inquiry tables and require AAL2 for staff database access. All public submissions must pass through the server routes, Turnstile verification and database-backed IP rate limiting.

## 4. Cloudflare Turnstile

1. Deploy an initial Worker with public forms disabled to obtain the actual `workers.dev` hostname, or reserve your custom domain first.
2. In Cloudflare, create a Turnstile widget for the production hostname.
3. Use the returned site key and secret in the values above, then rebuild/redeploy so the site key is included in the browser bundle.
4. Add any preview hostname separately only if you intend to accept real submissions there.
5. Test a valid challenge, expired token, invalid token, hostname mismatch and repeated submissions.
6. Add a Cloudflare rate-limiting rule for `POST /api/admin/auth` to slow password-guessing attempts; Supabase Auth also applies its own authentication rate limits.

The database rate limit is five submissions per IP per form type per hour. Cloudflare's `CF-Connecting-IP` header is used in production; requests without it fail closed.

## 5. Deploy

Authenticate Wrangler against the intended Cloudflare account, then run:

```bash
npm run deploy
```

**Workers Builds build command:** `npm run build` or `npm run cf:build`. Both now run the Webpack Next.js production build and generate the `.open-next` Worker bundle in the same build step. The OpenNext adapter uses `--skipNextBuild` to avoid a second Next.js build with Turbopack.

**Workers Builds deploy command:** `npx wrangler deploy` or `npx opennextjs-cloudflare deploy`. Both deploy the already-generated `.open-next` bundle. Do not configure the build step as `next build` alone: it does not create the OpenNext Worker bundle required by Wrangler.

The standard `npm run build` intentionally includes the Cloudflare adapter build. This keeps common Workers Builds settings (`npm run build` + `npx wrangler deploy`) compatible and ensures CI tests the same artifact that is deployed.

The Worker name is `alpha-ins`, matching `name` in `wrangler.jsonc`. Do not deploy this project to `alpha-nation-site`; that is a different Worker. Check the `alpha-ins` Worker logs and test `https://alpha-ins.aalphanation.workers.dev`. Preserve configured environment values when deploying from Wrangler; do not overwrite secrets.

## 6. Post-deploy acceptance tests

- `/`, `/agents`, `/carriers`, `/quote`, `/contact`, `/privacy`, and `/terms` load on desktop and mobile.
- Anonymous visitors can read only active carrier records.
- Anonymous visitors cannot read customer submissions, agent records, license records, or staff roles.
- Forms reject missing/invalid Turnstile tokens and reject requests after the rate limit.
- Valid form submissions appear in the website Supabase project.
- `/admin` and every nested admin route redirect unauthenticated/inactive users to `/admin/login` and users without verified MFA to `/admin/security`.
- Admin API routes and the database staff-role helper reject sessions without AAL2.
- Active staff with verified MFA can manage records; inactive accounts cannot.
- Admin responses are not cached.
- HSTS, CSP Report-Only, frame denial, MIME and referrer headers are present on the live HTTPS host.
- Confirm logs contain no customer message bodies, passwords, access tokens or secret values.

Do not announce the site until the build, Worker preview and all acceptance tests pass, the owner MFA account works, and the business-approved privacy/terms disclosures are published.
