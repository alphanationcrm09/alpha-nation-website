import { randomUUID } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import {
  cleanText, consumeRateLimit, getPrivilegedSubmissionClient, isPublicSubmissionConfigured, readJsonObject,
  validEmail, validPhone, verifyTurnstileDetailed, sendOwnerNotification, isActiveServiceState, createSubmissionFingerprint,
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
  const verification = await verifyTurnstileDetailed(request, body.turnstileToken, "appointment");
  if (!verification.ok) {
    console.error("Appointment Turnstile verification failed", { code: verification.code });
    return NextResponse.json(
      { error: "Security verification failed. Please retry the challenge.", diagnosticCode: verification.code },
      { status: 403, headers: { "Cache-Control": "no-store" } },
    );
  }

  const legal_first_name = cleanText(body.legalFirstName, 60);
  const legal_last_name = cleanText(body.legalLastName, 60);
  const full_name = `${legal_first_name} ${legal_last_name}`.trim();
  const residential_address = cleanText(body.residentialAddress, 240);
  const beneficiary_name = cleanText(body.beneficiaryName, 120) || null;
  const beneficiary_relationship = cleanText(body.beneficiaryRelationship, 60) || null;
  const phone = cleanText(body.phone, 32);
  const email = cleanText(body.email, 254) || null;
  const state_code = cleanText(body.stateCode, 2).toUpperCase();
  const zip_code = cleanText(body.zipCode, 10);
  const city = cleanText(body.city, 100);
  const insurance_type = cleanText(body.insuranceType, 80);
  const preferred_date = cleanText(body.preferredDate, 10);
  const preferred_time = cleanText(body.preferredTime, 20);
  const source = cleanText(body.source, 40) || "Website";
  const customer_timezone = cleanText(body.timeZone, 80);

  const validProducts = new Set(["Life Insurance","Final Expense","Home Insurance","Mortgage Protection","Term Life Insurance","Whole Life Insurance","Auto Insurance","ACA Health Insurance","Medicare","Solar","Debt Settlement","Health Insurance","Credit Repair","Debt Relief"]);
  const productsRequiringCoverage = new Set(["Final Expense","Term Life Insurance","Whole Life Insurance","Mortgage Protection"]);
  const requiresCoverage = productsRequiringCoverage.has(insurance_type);
  const coverage_amount = requiresCoverage ? Number(body.coverageAmount) : null;
  const validCoverage = !requiresCoverage || (Number.isInteger(coverage_amount) && coverage_amount !== null && coverage_amount >= 2000 && coverage_amount <= 50000);
  const stateIsActive = await isActiveServiceState(client, state_code);
  if (legal_first_name.length < 1 || legal_last_name.length < 1 || full_name.length < 3
    || residential_address.length < 5
    || !validCoverage
    || !validPhone(phone) || (email && !validEmail(email))
    || !stateIsActive || !/^[0-9]{5}(-[0-9]{4})?$/.test(zip_code)
    || city.length < 2 || !validProducts.has(insurance_type)
    || !/^\d{4}-\d{2}-\d{2}$/.test(preferred_date)
    || !/^(0?[1-9]|1[0-2]):[0-5][0-9] (AM|PM)$/.test(preferred_time)
    || customer_timezone.length < 3) {
    return NextResponse.json({ error: "Please check the form fields and try again." }, { status: 400 });
  }
  const selectedDate = new Date(`${preferred_date}T00:00:00Z`);
  let localToday = "";
  try {
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: customer_timezone, year: "numeric", month: "2-digit", day: "2-digit",
    }).formatToParts(new Date());
    const part = (type: string) => parts.find((item) => item.type === type)?.value || "";
    localToday = `${part("year")}-${part("month")}-${part("day")}`;
  } catch {
    return NextResponse.json({ error: "Please use a valid time zone setting." }, { status: 400 });
  }
  if (Number.isNaN(selectedDate.getTime()) || selectedDate.toISOString().slice(0, 10) !== preferred_date
    || preferred_date < localToday) {
    return NextResponse.json({ error: "Please select today or a future date." }, { status: 400 });
  }

  // Accept appointment requests from every supported US state. The team verifies
  // licensing, service eligibility, and agent availability before confirming.

  if (!await consumeRateLimit(request, "appointment", client)) return NextResponse.json({ error: "Too many requests. Please try again later." }, { status: 429 });

  const submission_fingerprint = createSubmissionFingerprint("appointment", {
    full_name, residential_address, beneficiary_name: beneficiary_name || "", beneficiary_relationship: beneficiary_relationship || "", coverage_amount: coverage_amount === null ? "" : String(coverage_amount),
    phone, email: email || "", state_code, zip_code, city, insurance_type, preferred_date, preferred_time, customer_timezone,
  });
  const crm_sync_submission_id = randomUUID();
  const contact_consent_text = "I ask Alpha Nation to contact me by phone or email about this appointment request using the details I provided. This is not consent to unrelated marketing or automated marketing calls or text messages.";
  const referral_consent = body.referralConsent === true;
  const referral_consent_text = referral_consent ? "Optional: I agree Alpha Nation may share my contact details and appointment request with a participating licensed professional, agency, or service provider so they can contact me by phone or email about this appointment request. This does not authorize unrelated marketing or automated marketing calls or text messages." : null;
  const referral_consent_at = referral_consent ? new Date().toISOString() : null;
  const referral_consent_source = referral_consent ? "public_appointment_form" : null;
  const { data: stored, error } = await client.from("appointments").insert({
    full_name, legal_first_name, legal_last_name, residential_address, beneficiary_name,
    beneficiary_relationship, coverage_amount, phone, email, state_code, zip_code, city, insurance_type,
    preferred_date, preferred_time, customer_timezone, source, contact_consent: true, contact_consent_text,
    referral_consent, referral_consent_text, referral_consent_at, referral_consent_source,
    marketing_consent: false, application_consent: false, status: "new",
    submission_fingerprint, crm_sync_submission_id, crm_sync_status: "pending", crm_sync_attempts: 0,
  }).select("id,created_at").single();
  if (error?.code === "23505" && submission_fingerprint) {
    return NextResponse.json({ ok: true, duplicate: true }, { headers: { "Cache-Control": "no-store" } });
  }
  if (error || !stored) {
    console.error("Appointment insert failed", { code: error?.code || "NO_ROW" });
    return NextResponse.json({ error: "We could not submit your request. Please try again.", diagnosticCode: error?.code || "UNKNOWN" }, { status: 500, headers: { "Cache-Control": "no-store" } });
  }
  await sendOwnerNotification("appointment", `New appointment request for ${insurance_type}, ${state_code}, preferred date ${preferred_date}.`);
  const assignedAgent = await findEligibleReferralAgent(client, insurance_type, state_code || "", referral_consent, String(stored.id));
  const delivery = await deliverWebsiteLeadToCrm(createWebsiteLeadPayload({
    submissionId: crm_sync_submission_id, fullName: full_name, phone, email, stateCode: state_code,
    zipCode: zip_code, city, campaign: insurance_type, kind: "appointment", consentText: contact_consent_text,
    consentAt: String(stored.created_at || new Date().toISOString()),
    referralConsent: referral_consent, referralConsentAt: referral_consent_at,
    referralConsentText: referral_consent_text, referralConsentSource: referral_consent_source,
    assignedAgent,
    message: null, residentialAddress: residential_address, beneficiaryName: beneficiary_name,
    beneficiaryRelationship: beneficiary_relationship, coverageAmount: coverage_amount,
    preferredDate: preferred_date, preferredTime: preferred_time, customerTimezone: customer_timezone,
  }));
  await client.from("appointments").update({
    crm_sync_status: delivery.status,
    crm_sync_last_error: delivery.status === "synced" ? null : delivery.errorCode,
    crm_sync_attempts: 1,
    crm_sync_updated_at: new Date().toISOString(),
  }).eq("id", stored.id);
  return NextResponse.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
}