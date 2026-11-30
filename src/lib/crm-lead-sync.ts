import "server-only";
import { createHmac } from "node:crypto";

export type WebsiteLeadSyncInput = {
  submissionId: string;
  submissionType: "inquiry" | "appointment";
  campaign: string;
  fullName: string;
  phone: string;
  email: string | null;
  stateCode: string | null;
  zipCode: string | null;
  message: string | null;
  sourcePage: string;
  contactConsent: true;
  contactConsentText: string;
  contactConsentRecordedAt: string;
  preferredDate?: string | null;
  preferredTime?: string | null;
  timeZone?: string | null;
};

export type WebsiteLeadSyncResult =
  | { status: "synced"; leadId: string; duplicate: boolean }
  | { status: "not_configured" }
  | { status: "pending"; reason: "http_error" | "network_error" | "invalid_response" };

function getEndpoint(): string | null {
  const raw = process.env.CRM_SUPABASE_URL;
  if (!raw) return null;
  try {
    const url = new URL(raw);
    if (url.protocol !== "https:" || !url.hostname.endsWith(".supabase.co") || url.pathname !== "/" || url.search || url.hash) {
      return null;
    }
    return url.origin + "/functions/v1/website-lead-ingest";
  } catch {
    return null;
  }
}

function delay(milliseconds: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

export async function syncWebsiteLeadToCrm(input: WebsiteLeadSyncInput): Promise<WebsiteLeadSyncResult> {
  const endpoint = getEndpoint();
  const secret = process.env.ALPHA_WEBSITE_INGEST_SECRET || "";
  if (!endpoint || secret.length < 32) return { status: "not_configured" };

  const timestamp = String(Math.floor(Date.now() / 1000));
  const body = JSON.stringify(input);
  const signature = createHmac("sha256", secret).update(timestamp + "." + body, "utf8").digest("hex");

  for (let attempt = 0; attempt < 3; attempt += 1) {
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "x-alpha-timestamp": timestamp,
          "x-alpha-signature": "v1=" + signature,
        },
        body,
        cache: "no-store",
        signal: AbortSignal.timeout(8000),
      });
      const result = await response.json().catch(() => null) as { ok?: boolean; lead_id?: string; duplicate?: boolean } | null;
      if (response.ok && result?.ok === true && typeof result.lead_id === "string") {
        return { status: "synced", leadId: result.lead_id, duplicate: result.duplicate === true };
      }
      if (response.status < 500 && response.status !== 429) {
        return { status: "pending", reason: "http_error" };
      }
      if (attempt === 2) return { status: "pending", reason: "http_error" };
    } catch {
      if (attempt === 2) return { status: "pending", reason: "network_error" };
    }
    await delay(250 * (attempt + 1));
  }
  return { status: "pending", reason: "network_error" };
}
