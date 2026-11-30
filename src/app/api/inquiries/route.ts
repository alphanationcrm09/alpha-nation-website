import { NextRequest, NextResponse } from "next/server";
import {
  cleanText, consumeRateLimit, getPrivilegedSubmissionClient, isPublicSubmissionConfigured, readJsonObject,
  validEmail, validPhone, verifyTurnstile, sendOwnerNotification, isActiveServiceState, createSubmissionFingerprint,
} from "@/lib/public-submission";
import { syncWebsiteLeadToCrm } from "@/lib/crm-lead-sync";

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

  const validTypes = new Set(["Life Insurance","Final Expense","Home Insurance","Mortgage Protection","Term Life Insurance","Whole Life Insurance","Auto Insurance","ACA Health Insurance","Medicare","Solar","Debt Settlement","General question"]);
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
  const inserted = await client.from("inquiries").insert({
    full_name, phone, email, state_code, zip_code, inquiry_type, message,
    source: "Website", contact_consent: true, status: "new",
    submission_fingerprint,
  }).select("id,internal_notes").single();

  let inquiryRow = inserted.data;
  let duplicate = false;
  if (inserted.error?.code === "23505" && submission_fingerprint) {
    const existing = await client.from("inquiries").select("id,internal_notes")
      .eq("submission_fingerprint", submission_fingerprint).maybeSingle();
    inquiryRow = existing.data;
    duplicate = true;
  } else if (inserted.error) {
    return NextResponse.json({ error: "We could not send your message. Please try again." }, { status: 500 });
  }
  if (!inquiryRow?.id) return NextResponse.json({ error: "We could not verify your inquiry. Please try again." }, { status: 500 });

  const crmSync = inquiry_type === "General question"
    ? { status: "not_applicable" as const }
    : await syncWebsiteLeadToCrm({
      submissionId: inquiryRow.id,
      submissionType: "inquiry",
      campaign: inquiry_type,
      fullName: full_name,
      phone,
      email,
      stateCode: state_code,
      zipCode: zip_code,
      message,
      sourcePage: new URL(request.url).pathname,
      contactConsent: true,
      contactConsentText: "I ask Alpha Nation to contact me by phone or email about this specific inquiry using the details I provided. This is not consent to unrelated marketing or automated marketing calls or text messages.",
      contactConsentRecordedAt: new Date().toISOString(),
    });

  const marker = crmSync.status === "synced"
    ? "[CRM_SYNC_STATUS:SYNCED:" + crmSync.leadId + "]"
    : "[CRM_SYNC_STATUS:" + crmSync.status.toUpperCase() + (("reason" in crmSync) ? ":" + crmSync.reason : "") + "]";
  const priorNotes = String(inquiryRow.internal_notes || "").split("\n")
    .filter((line: string) => !line.startsWith("[CRM_SYNC_STATUS:") && line.trim()).join("\n");
  const noteUpdate = await client.from("inquiries").update({
    internal_notes: [priorNotes, marker].filter(Boolean).join("\n"),
  }).eq("id", inquiryRow.id);
  if (noteUpdate.error) console.error("Inquiry sync status could not be saved", { submissionId: inquiryRow.id });

  if (crmSync.status === "pending" || crmSync.status === "not_configured") {
    console.error("Website inquiry is saved; CRM delivery is pending", { submissionId: inquiryRow.id, reason: "reason" in crmSync ? crmSync.reason : crmSync.status });
  }

  await sendOwnerNotification("inquiry", `New ${inquiry_type} inquiry received from ${state_code || "an unspecified state"}.${crmSync.status === "pending" || crmSync.status === "not_configured" ? " CRM delivery is pending." : ""}`);
  return NextResponse.json({ ok: true, duplicate, crmSyncStatus: crmSync.status }, { headers: { "Cache-Control": "no-store" } });
}
