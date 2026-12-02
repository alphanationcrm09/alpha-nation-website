# Alpha Nation Website → CRM lead delivery

This Worker runs every five minutes and asks the website's private server route to retry pending website-to-CRM lead deliveries. It does not read customer tables or return customer records.

## Required runtime secrets

Set these as Cloudflare Worker secrets (never commit them):

- \`WEBSITE_LEAD_SYNC_RETRY_URL\`: the full HTTPS URL ending in \`/api/internal/lead-sync/retry\`
- \`WEBSITE_LEAD_SYNC_CRON_SECRET\`: a randomly generated secret of at least 32 characters. The same value must be configured as \`LEAD_SYNC_CRON_SECRET\` on the website Worker.

## Deploy

From the website repository root:

\`\`\`powershell
npx wrangler secret put WEBSITE_LEAD_SYNC_RETRY_URL --config lead-sync-worker/wrangler.jsonc
npx wrangler secret put WEBSITE_LEAD_SYNC_CRON_SECRET --config lead-sync-worker/wrangler.jsonc
npx wrangler deploy --config lead-sync-worker/wrangler.jsonc
\`\`\`

The Cloudflare account must be authenticated with Wrangler first. The Worker cron is configured in the committed Wrangler file.

## Safety

- A single run attempts at most 40 inquiry rows and 40 appointment rows.
- All requests to the private website route require a bearer secret.
- The retry route uses the website's server-only Supabase secret.
- Customer data remains in the website and CRM databases. This Worker handles only the request/response and aggregate counts.
