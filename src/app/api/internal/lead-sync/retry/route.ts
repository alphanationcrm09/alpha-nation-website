import { timingSafeEqual } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import {
  getPrivilegedSubmissionClient,
} from "@/lib/public-submission";
import { runtimeEnv } from "@/lib/runtime-env";
import { createWebsiteLeadPayload, deliverWebsiteLeadToCrm, findEligibleReferralAgent } from "@/lib/lead-sync";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const LIMIT_PER_TABLE = 40;

function authorized(request: NextRequest) {
  const secret = runtimeEnv("LEAD_SYNC_CRON_SECRET");
  const supplied = request.headers.get("authorization") || "";
  if (!secret || secret.length < 32 || !supplied.startsWith("Bearer ")) return false;
  const candidate = Buffer.from(supplied.slice(7));
  const expected = Buffer.from(secret);
  return candidate.length === expected.length && timingSafeEqual(candidate, expected);
}

export async function POST(request: NextRequest) {
  if (!authorized(request)) return NextResponse.json({ error: "Unauthorized." }, { status: 401, headers: { "Cache-Control": "no-store" } });
  const client = getPrivilegedSubmissionClient();
  if (!client) return NextResponse.json({ error: "Website submission storage is not configured." }, { status: 503 });

  const summary = {
    inquiries: { attempted: 0, synced: 0, pending: 0, failed: 0 },
    appointments: { attempted: 0, synced: 0, pending: 0, failed: 0 },
  };
  const sources = [
    {
      table: "inquiries" as const,
      kind: "inquiry" as const,
      campaignField: "inquiry_type",
      cityField: null,
      consentText: "I ask Alpha Nation to contact me by phone or email about this specific inquiry using the details I provided. This is not consent to unrelated marketing or automated marketing calls or text messages.",
    },
    {
      table: "appointments" as const,
      kind: "appointment" as const,
      campaignField: "insurance_type",
      cityField: "city",
      consentText: "I ask Alpha Nation to contact me by phone or email about this appointment request using the details I provided. This is not consent to unrelated marketing or automated marketing calls or text messages.",
    },
  ];

  for (const source of sources) {
    const baseFields = source.cityField
      ? "id,created_at,crm_sync_submission_id,crm_sync_attempts,full_name,phone,email,state_code,zip_code,city," + source.campaignField + ",contact_consent"
      : "id,created_at,crm_sync_submission_id,crm_sync_attempts,full_name,phone,email,state_code,zip_code," + source.campaignField + ",contact_consent";
    const requestDetailFields = source.cityField
      ? ",residential_address,beneficiary_name,beneficiary_relationship,coverage_amount,preferred_date,preferred_time,customer_timezone"
      : ",message";
    const fields = baseFields + requestDetailFields + ",referral_consent,referral_consent_at,referral_consent_text,referral_consent_source";
    const { data, error } = await client
      .from(source.table)
      .select(fields)
      .eq("crm_sync_status", "pending")
      .order("created_at", { ascending: true })
      .limit(LIMIT_PER_TABLE);
    if (error) {
      return NextResponse.json({ error: "Pending lead queue could not be read.", source: source.table }, { status: 503 });
    }

    for (const row of data || []) {
      summary[source.table].attempted += 1;
      const record = row as unknown as Record<string, unknown>;
      const fullName = String(record.full_name || "").trim();
      const phone = String(record.phone || "").trim();
      const stateCode = String(record.state_code || "").trim().toUpperCase();
      const campaign = String(record[source.campaignField] || "").trim();
      const submissionId = String(record.crm_sync_submission_id || "");
      if (!submissionId || record.contact_consent !== true || !fullName || !phone || !campaign) {
        await client.from(source.table).update({
          crm_sync_status: "failed",
          crm_sync_last_error: "OUTBOX_RECORD_INCOMPLETE",
          crm_sync_attempts: Number(record.crm_sync_attempts || 0) + 1,
          crm_sync_updated_at: new Date().toISOString(),
        }).eq("id", record.id);
        summary[source.table].pending += 1;
        continue;
      }

      const assignedAgent = await findEligibleReferralAgent(client, campaign, stateCode, record.referral_consent === true, submissionId);
      const lead = createWebsiteLeadPayload({
        submissionId,
        fullName,
        phone,
        email: typeof record.email === "string" && record.email ? record.email : null,
        stateCode,
        zipCode: typeof record.zip_code === "string" && record.zip_code ? record.zip_code : null,
        city: source.cityField && typeof record.city === "string" ? record.city : null,
        campaign,
        kind: source.kind,
        consentText: source.consentText,
        consentAt: String(record.created_at || new Date().toISOString()),
        referralConsent: record.referral_consent === true,
        referralConsentAt: typeof record.referral_consent_at === "string" ? record.referral_consent_at : null,
        referralConsentText: typeof record.referral_consent_text === "string" ? record.referral_consent_text : null,
        referralConsentSource: record.referral_consent_source === "public_inquiry_form" || record.referral_consent_source === "public_appointment_form" ? record.referral_consent_source : null,
        assignedAgent,
        message: !source.cityField && typeof record.message === "string" ? record.message : null,
        residentialAddress: source.cityField && typeof record.residential_address === "string" ? record.residential_address : null,
        beneficiaryName: source.cityField && typeof record.beneficiary_name === "string" ? record.beneficiary_name : null,
        beneficiaryRelationship: source.cityField && typeof record.beneficiary_relationship === "string" ? record.beneficiary_relationship : null,
        coverageAmount: source.cityField && record.coverage_amount !== null && record.coverage_amount !== undefined && Number.isFinite(Number(record.coverage_amount)) ? Number(record.coverage_amount) : null,
        preferredDate: source.cityField && typeof record.preferred_date === "string" ? record.preferred_date : null,
        preferredTime: source.cityField && typeof record.preferred_time === "string" ? record.preferred_time : null,
        customerTimezone: source.cityField && typeof record.customer_timezone === "string" ? record.customer_timezone : null,
      });
      const delivery = await deliverWebsiteLeadToCrm(lead);
      const update = {
        crm_sync_status: delivery.status,
        crm_sync_last_error: delivery.status === "synced" ? null : delivery.errorCode,
        crm_sync_attempts: Number(record.crm_sync_attempts || 0) + 1,
        crm_sync_updated_at: new Date().toISOString(),
      };
      const { error: updateError } = await client.from(source.table).update(update).eq("id", record.id);
      if (updateError || delivery.status === "pending") summary[source.table].pending += 1;
      else if (delivery.status === "failed") summary[source.table].failed += 1;
      else summary[source.table].synced += 1;
    }
  }

  return NextResponse.json({ ok: true, summary, customer_records_returned: 0 }, { headers: { "Cache-Control": "no-store" } });
}