import { createHmac } from "node:crypto";
import type { SupabaseClient } from "@supabase/supabase-js";
import { runtimeEnv } from "@/lib/runtime-env";

export type ReferralAgent = {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  state_code: string;
  line_of_authority: string;
};

export type WebsiteLead = {
  submission_id: string;
  full_name: string;
  phone: string;
  email: string | null;
  state_code: string;
  zip_code: string | null;
  city: string | null;
  campaign: string;
  source: "Website inquiry" | "Website appointment";
  contact_consent: true;
  contact_consent_at: string;
  contact_consent_text: string;
  consent_source: "public_inquiry_form" | "public_appointment_form";
  referral_consent: boolean;
  referral_consent_at: string | null;
  referral_consent_text: string | null;
  referral_consent_source: "public_inquiry_form" | "public_appointment_form" | null;
  assigned_agent: ReferralAgent | null;
  message: string | null;
  residential_address: string | null;
  beneficiary_name: string | null;
  beneficiary_relationship: string | null;
  coverage_amount: number | null;
  preferred_date: string | null;
  preferred_time: string | null;
  customer_timezone: string | null;
};


const LINE_OF_AUTHORITY_BY_CAMPAIGN: Record<string, string> = {
  "Life": "life", "Life Insurance": "life", "Final Expense": "life",
  "Term Life": "life", "Term Life Insurance": "life", "Whole Life": "life",
  "Whole Life Insurance": "life", "Mortgage Protection": "life",
  "Auto": "property_casualty", "Auto Insurance": "property_casualty",
  "Home": "property_casualty", "Home Insurance": "property_casualty",
};
const HUMAN_REVIEW_CAMPAIGNS = new Set(["Medicare", "ACA", "ACA Health Insurance", "Health Insurance", "Debt Settlement", "Solar"]);

type LicenseCandidate = {
  agent_id: string;
  state_code: string;
  lines_of_authority: string[];
  expires_at: string;
  agents: { id: string; full_name: string; email: string | null; phone: string | null; status: string; states: string[] } | null;
};

export async function findEligibleReferralAgent(
  client: SupabaseClient,
  campaign: string,
  stateCode: string,
  referralConsent: boolean,
  submissionId: string,
): Promise<ReferralAgent | null> {
  const state = stateCode.trim().toUpperCase();
  const line = LINE_OF_AUTHORITY_BY_CAMPAIGN[campaign.trim()];
  if (!referralConsent || !/^[A-Z]{2}$/.test(state) || !line || HUMAN_REVIEW_CAMPAIGNS.has(campaign.trim())) return null;

  const today = new Date().toISOString().slice(0, 10);
  const { data, error } = await client
    .from("agent_licenses")
    .select("agent_id,state_code,lines_of_authority,expires_at,agents!inner(id,full_name,email,phone,status,states)")
    .eq("state_code", state)
    .eq("verification_status", "verified")
    .gte("expires_at", today)
    .eq("agents.status", "active")
    .limit(50);
  if (error || !data?.length) return null;

  const candidates = (data as unknown as LicenseCandidate[]).filter((record) =>
    record.state_code === state
    && record.lines_of_authority?.includes(line)
    && record.agents?.status === "active"
    && record.agents.states?.includes(state)
  );
  if (!candidates.length) return null;

  // Stable selection by submission UUID spreads assignments without storing customer data in the agent registry.
  const seed = Number.parseInt(submissionId.replace(/-/g, "").slice(0, 8), 16) || 0;
  const chosen = candidates[seed % candidates.length];
  if (!chosen.agents) return null;
  return {
    id: chosen.agents.id,
    name: chosen.agents.full_name,
    email: chosen.agents.email,
    phone: chosen.agents.phone,
    state_code: state,
    line_of_authority: line,
  };
}

export type CrmDeliveryResult =
  | { status: "synced"; duplicate: boolean }
  | { status: "pending" | "failed"; errorCode: string };

export async function deliverWebsiteLeadToCrm(lead: WebsiteLead): Promise<CrmDeliveryResult> {
  const endpoint = runtimeEnv("WEBSITE_TO_CRM_URL");
  const secret = runtimeEnv("WEBSITE_TO_CRM_SECRET");
  if (!endpoint || !secret || secret.length < 32) {
    return { status: "pending", errorCode: "CRM_SYNC_NOT_CONFIGURED" };
  }

  let parsed: URL;
  try {
    parsed = new URL(endpoint);
  } catch {
    return { status: "pending", errorCode: "CRM_SYNC_URL_INVALID" };
  }
  if (parsed.protocol !== "https:" || !parsed.hostname.endsWith(".supabase.co")) {
    return { status: "pending", errorCode: "CRM_SYNC_URL_NOT_ALLOWED" };
  }

  const body = JSON.stringify(lead);
  const timestamp = String(Math.floor(Date.now() / 1000));
  const signature = createHmac("sha256", secret).update(timestamp + "." + body, "utf8").digest("hex");

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-alpha-timestamp": timestamp,
        "x-alpha-signature": signature,
      },
      body,
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) {
      const failure = await response.json().catch(() => null) as { error?: string } | null;
      if (response.status === 409 && failure?.error === "LEAD_UNIQUE_CONFLICT") {
        return { status: "failed", errorCode: "CRM_LEAD_UNIQUE_CONFLICT" };
      }
      return { status: "pending", errorCode: "CRM_SYNC_HTTP_" + response.status };
    }
    const result = await response.json().catch(() => null) as { ok?: boolean; duplicate?: boolean } | null;
    if (result?.ok !== true) {
      return { status: "pending", errorCode: "CRM_SYNC_INVALID_RESPONSE" };
    }
    return { status: "synced", duplicate: result.duplicate === true };
  } catch (error) {
    return {
      status: "pending",
      errorCode: error instanceof Error && error.name === "TimeoutError" ? "CRM_SYNC_TIMEOUT" : "CRM_SYNC_NETWORK_ERROR",
    };
  }
}

export function createWebsiteLeadPayload(input: {
  submissionId: string;
  fullName: string;
  phone: string;
  email: string | null;
  stateCode: string;
  zipCode: string | null;
  city: string | null;
  campaign: string;
  kind: "inquiry" | "appointment";
  consentText: string;
  consentAt: string;
  referralConsent: boolean;
  referralConsentAt: string | null;
  referralConsentText: string | null;
  referralConsentSource: "public_inquiry_form" | "public_appointment_form" | null;
  assignedAgent: ReferralAgent | null;
  message: string | null;
  residentialAddress: string | null;
  beneficiaryName: string | null;
  beneficiaryRelationship: string | null;
  coverageAmount: number | null;
  preferredDate: string | null;
  preferredTime: string | null;
  customerTimezone: string | null;
}): WebsiteLead {
  return {
    submission_id: input.submissionId,
    full_name: input.fullName,
    phone: input.phone,
    email: input.email,
    state_code: input.stateCode.toUpperCase(),
    zip_code: input.zipCode,
    city: input.city,
    campaign: input.campaign,
    source: input.kind === "appointment" ? "Website appointment" : "Website inquiry",
    contact_consent: true,
    contact_consent_at: input.consentAt,
    contact_consent_text: input.consentText,
    consent_source: input.kind === "appointment" ? "public_appointment_form" : "public_inquiry_form",
    referral_consent: input.referralConsent,
    referral_consent_at: input.referralConsentAt,
    referral_consent_text: input.referralConsentText,
    referral_consent_source: input.referralConsentSource,
    assigned_agent: input.assignedAgent,
    message: input.message,
    residential_address: input.residentialAddress,
    beneficiary_name: input.beneficiaryName,
    beneficiary_relationship: input.beneficiaryRelationship,
    coverage_amount: input.coverageAmount,
    preferred_date: input.preferredDate,
    preferred_time: input.preferredTime,
    customer_timezone: input.customerTimezone,
  };
}