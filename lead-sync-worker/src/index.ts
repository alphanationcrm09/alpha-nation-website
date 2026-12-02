type ScheduledController = { scheduledTime: number; cron: string };
type ExecutionContext = { waitUntil(promise: Promise<unknown>): void };

export interface Env {
  WEBSITE_LEAD_SYNC_RETRY_URL: string;
  WEBSITE_LEAD_SYNC_CRON_SECRET: string;
}

type RetrySummary = {
  ok?: boolean;
  summary?: {
    inquiries?: { attempted?: number; synced?: number; pending?: number };
    appointments?: { attempted?: number; synced?: number; pending?: number };
  };
};

async function drainPending(env: Env) {
  if (!env.WEBSITE_LEAD_SYNC_RETRY_URL || !env.WEBSITE_LEAD_SYNC_CRON_SECRET || env.WEBSITE_LEAD_SYNC_CRON_SECRET.length < 32) {
    throw new Error("Lead sync retry Worker is missing its required secrets.");
  }
  const target = new URL(env.WEBSITE_LEAD_SYNC_RETRY_URL);
  if (target.protocol !== "https:" || !target.pathname.endsWith("/api/internal/lead-sync/retry")) {
    throw new Error("Lead sync retry URL is not an approved HTTPS route.");
  }
  const response = await fetch(target.toString(), {
    method: "POST",
    headers: {
      "Authorization": "Bearer " + env.WEBSITE_LEAD_SYNC_CRON_SECRET,
      "Content-Type": "application/json",
    },
    body: "{}",
    signal: AbortSignal.timeout(20_000),
  });
  if (!response.ok) throw new Error("Lead sync retry endpoint returned HTTP " + response.status + ".");
  const result = await response.json() as RetrySummary;
  if (result.ok !== true) throw new Error("Lead sync retry endpoint returned an invalid response.");
  return result.summary || {};
}

const leadSyncWorker = {
  async scheduled(_controller: ScheduledController, env: Env, ctx: ExecutionContext) {
    ctx.waitUntil(drainPending(env).then((summary) => {
      console.log("Website lead retry pass completed.", summary);
    }).catch((error) => {
      console.error("Website lead retry pass failed.", error instanceof Error ? error.message : "Unknown error");
      throw error;
    }));
  },

  async fetch(request: Request) {
    const url = new URL(request.url);
    if (request.method === "GET" && url.pathname === "/health") {
      return new Response(JSON.stringify({
        service: "alpha-nation-lead-sync-retry",
        purpose: "Scheduled retry of pending website-to-CRM lead deliveries.",
        customer_data_returned: false,
      }), {
        headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
      });
    }
    return new Response("Not found.", { status: 404 });
  },
};

export default leadSyncWorker;
