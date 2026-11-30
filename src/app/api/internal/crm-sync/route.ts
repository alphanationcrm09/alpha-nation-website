import { timingSafeEqual } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { getPrivilegedSubmissionClient, isPublicSubmissionConfigured } from "@/lib/public-submission";
import { syncWebsiteLeadToCrm } from "@/lib/crm-lead-sync";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function constantTimeSecretMatch(expected: string, supplied: string): boolean {
  const a = Buffer.from(expected, "utf8");
  const b = Buffer.from(supplied, "utf8");
  if (a.length < 32 || a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

function replaceSyncMarker(notes: string | null, marker: string): string {
  const retained = String(notes || "").split("\n")
    .filter((line) => !line.startsWith("[CRM_SYNC_STATUS:") && line.trim());
  return [...retained, marker].join("\n");
}

export async function POST(request: NextRequest) {
  const expected = process.env.CRM_SYNC_RETRY_SECRET || "";
  const supplied = request.headers.get("x-alpha-crm-sync-secret") || "";
  if (expected.length < 32) return NextResponse.json({ error: "Sync service is not configured." }, { status: 503 });
  if (!constantTimeSecretMatch(expected, supplied)) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  if (!isPublicSubmissionConfigured()) return NextResponse.json({ error: "Website database is not configured." }, { status: 503 });

  const client = getPrivilegedSubmissionClient();
  if (!client) return NextResponse.json({ error: "Website database is not available." }, { status: 503 });

  const [inquiryResult, appointmentResult] = await Promise.all([
    client.from("inquiries").select("id,full_name,phone,email,state_code,zip_code,inquiry_type,message,contact_consent,created_at,internal_notes")
      .ilike("internal_notes", "%[CRM_SYNC_STATUS:%").order("created_at", { ascending: true }).limit(100),
    client.from("appointments").select("id,full_name,phone,email,state_code,zip_code,insurance_type,city,preferred_date,preferred_time,customer_timezone,contact_consent,created_at,internal_notes")
      .ilike("internal_notes", "%[CRM_SYNC_STATUS:%").order("created_at", { ascending: true }).limit(100),
  ]);
  if (inquiryResult.error || appointmentResult.error) {
    return NextResponse.json({ error: "Pending CRM sync records could not be loaded." }, { status: 503 });
  }

  const pendingInquiries = (inquiryResult.data || []).filter((row) =>
    String(row.internal_notes || "").includes("[CRM_SYNC_STATUS:PENDING")
      || String(row.internal_notes || "").includes("[CRM_SYNC_STATUS:NOT_CONFIGURED"),
  );
  const pendingAppointments = (appointmentResult.data || []).filter((row) =>
    String(row.internal_notes || "").includes("[CRM_SYNC_STATUS:PENDING")
      || String(row.internal_notes || "").includes("[CRM_SYNC_STATUS:NOT_CONFIGURED"),
  );

  let synced = 0;
  let stillPending = 0;
  let skipped = 0;

  for (const row of pendingInquiries) {
    if (!row.contact_consent || row.inquiry_type === "General question") { skipped += 1; continue; }
    const result = await syncWebsiteLeadToCrm({
      submissionId: row.id,
      submissionType: "inquiry",
      campaign: row.inquiry_type,
      fullName: row.full_name,
      phone: row.phone,
      email: row.email,
      stateCode: row.state_code,
      zipCode: row.zip_code,
      message: row.message,
      sourcePage: "/internal-reconciliation",
      contactConsent: true,
      contactConsentText: "I ask Alpha Nation to contact me by phone or email about this specific inquiry using the details I provided. This is not consent to unrelated marketing or automated marketing calls or text messages.",
      contactConsentRecordedAt: row.created_at,
    });
    const marker = result.status === "synced"
      ? "[CRM_SYNC_STATUS:SYNCED:" + result.leadId + "]"
      : "[CRM_SYNC_STATUS:" + result.status.toUpperCase() + (("reason" in result) ? ":" + result.reason : "") + "]";
    const update = await client.from("inquiries").update({ internal_notes: replaceSyncMarker(row.internal_notes, marker) }).eq("id", row.id);
    if (result.status === "synced" && !update.error) synced += 1;
    else stillPending += 1;
  }

  for (const row of pendingAppointments) {
    if (!row.contact_consent) { skipped += 1; continue; }
    const result = await syncWebsiteLeadToCrm({
      submissionId: row.id,
      submissionType: "appointment",
      campaign: row.insurance_type,
      fullName: row.full_name,
      phone: row.phone,
      email: row.email,
      stateCode: row.state_code,
      zipCode: row.zip_code,
      message: "Appointment request for " + (row.city || "unspecified city") + ", " + row.state_code,
      sourcePage: "/internal-reconciliation",
      contactConsent: true,
      contactConsentText: "I ask Alpha Nation to contact me by phone or email about this appointment request using the details I provided. This is not consent to unrelated marketing or automated marketing calls or text messages.",
      contactConsentRecordedAt: row.created_at,
      preferredDate: row.preferred_date,
      preferredTime: row.preferred_time,
      timeZone: row.customer_timezone,
    });
    const marker = result.status === "synced"
      ? "[CRM_SYNC_STATUS:SYNCED:" + result.leadId + "]"
      : "[CRM_SYNC_STATUS:" + result.status.toUpperCase() + (("reason" in result) ? ":" + result.reason : "") + "]";
    const update = await client.from("appointments").update({ internal_notes: replaceSyncMarker(row.internal_notes, marker) }).eq("id", row.id);
    if (result.status === "synced" && !update.error) synced += 1;
    else stillPending += 1;
  }

  return NextResponse.json({
    ok: true,
    scanned: pendingInquiries.length + pendingAppointments.length,
    synced,
    stillPending,
    skipped,
  }, { headers: { "Cache-Control": "no-store" } });
}
