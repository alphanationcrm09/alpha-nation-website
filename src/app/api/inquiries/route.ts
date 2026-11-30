import { randomUUID } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import {
  cleanText, consumeRateLimit, getPrivilegedSubmissionClient, isPublicSubmissionConfigured, readJsonObject,
  validEmail, validPhone, verifyTurnstile, sendOwnerNotification, isActiveServiceState, createSubmissionFingerprint,
} from "@/lib/public-submission";
import { createWebsiteLeadPayload, deliverWebsiteLeadToCrm, findEligibleReferralAgent } from "@/lib/lead-sync";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  if (!request.headers.get("content-type")?.toLowerCase().includes("application/json")) {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  const body = await readJsonObject(request, 12000);
  if (!body) return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  if (!isPublicSubmissionConfigured()) return NextResponse.json({ error: "Online requests are temporarily unavailable." }, { status: 503 });
  const client = getPrivilegedSubmissionClient();
  if (!client) return NextResponse.json({ error: "Online requests are temporarily unavailable." }, { status: 503 });

  if (cleanText(body.website, 200)) return NextResponse.json({ error: "Request rejected." }, { status: 400 });
  if (body.contactConsent !== true) return NextResponse.json({ error: "Contact consent is required." }, { status: 400 });
  if (!await verifyTurnstile(request, body.turnstileToken, "inquiry")) return NextResponse.json({ error: "Security verification failed. Please retry the challenge." }, { status: 403 });

  const full_name = cleanText(body.fullName, 120);
  const phone = cleanText(body.phone, 32);
  const email = cleanText(body.email, 254) || null;
  const state_code = cleanText(body.stateCode, 2).toUpperCase() || null;
  const zip_code = cleanText(body.zipCode, 10) || null;
  const inquiry_type = cleanText(body.inquiryType, 80);
  const message = cleanText(body.message, 3000) || null;

  const validTypes = new Set(["Life Insurance","Final Expense","Home Insurance","Mortgage Protection","Term Life Insurance","Whole Life Insurance","Auto Insurance","ACA Health Insurance","Medicare","Solar","Debt Settlement","General question","Credit Repair","Debt Relief"]);
  const stateIsActive = !state_code || await isActiveServiceState(client, state_code);
  if (full_name.length < 2 || !validPhone(phone) || (email && !validEmail(email))
    || !stateIsActive
    || (zip_code && !/^[0-9]{5}(-[0-9]{4})?$/.test(zip_code))
    || !validTypes.has(inquiry_type)) {
    return NextResponse.json({ error: "Please check the form fields and try again." }, { status: 400 });
  }

  if (!await consumeRateLimit(request, "inquiry", client)) return NextResponse.json({ error: "Too many requests. Please try again later." }, { status: 429 });

  const submission_fingerprint = createSubmissionFingerprint("inquiry", {
    full_name, phone, email: email || "", state_code: state_code || "", zip_code: zip_code || "", inquiry_type, message: message || "",
  });
  const crm_sync_submission_id = randomUUID();
  const contact_consent_text = "I ask Alpha Nation to contact me by phone or email about this specific inquiry using the details I provided. This is not consent to unrelated marketing or automated marketing calls or text messages.";
  const referral_consent = body.referralConsent === true;
  const referral_consent_text = referral_consent ? "Optional: I agree Alpha Nation may share my contact details and inquiry with a participating licensed professional, agency, or service provider so they can contact me by phone or email about this specific request. This does not authorize unrelated marketing or automated marketing calls or text messages." : null;
  const referral_consent_at = referral_consent ? new Date().toISOString() : null;
  const referral_consent_source = referral_consent ? "public_inquiry_form" : null;
  const { data: stored, error } = await client.from("inquiries").insert({
    full_name, phone, email, state_code, zip_code, inquiry_type, message,
    source: "Website", contact_consent: true, contact_consent_text,
    referral_consent, referral_consent_text, referral_consent_at, referral_consent_source, status: "new",
    submission_fingerprint, crm_sync_submission_id, crm_sync_status: "pending", crm_sync_attempts: 0,
  }).select("id,created_at").single();
  if (error?.code === "23505" && submission_fingerprint) {
    return NextResponse.json({ ok: true, duplicate: true }, { headers: { "Cache-Control": "no-store" } });
  }
  if (error || !stored) return NextResponse.json({ error: "We could not send your message. Please try again." }, { status: 500 });
  await sendOwnerNotification("inquiry", `New ${inquiry_type} inquiry received from ${state_code || "an unspecified state"}.`);
  const assignedAgent = await findEligibleReferralAgent(client, inquiry_type, state_code || "", referral_consent, String(stored.id));
  const delivery = await deliverWebsiteLeadToCrm(createWebsiteLeadPayload({
    submissionId: crm_sync_submission_id, fullName: full_name, phone, email, stateCode: state_code || "",
    zipCode: zip_code, city: null, campaign: inquiry_type, kind: "inquiry", consentText: contact_consent_text,
    consentAt: String(stored.created_at || new Date().toISOString()),
    referralConsent: referral_consent, referralConsentAt: referral_consent_at,
    referralConsentText: referral_consent_text, referralConsentSource: referral_consent_source,
    assignedAgent,
    message, residentialAddress: null, beneficiaryName: null, beneficiaryRelationship: null,
    coverageAmount: null, preferredDate: null, preferredTime: null, customerTimezone: null,
  }));
  await client.from("inquiries").update({
    crm_sync_status: delivery.status,
    crm_sync_last_error: delivery.status === "synced" ? null : delivery.errorCode,
    crm_sync_attempts: 1,
    crm_sync_updated_at: new Date().toISOString(),
  }).eq("id", stored.id);
  return NextResponse.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
}