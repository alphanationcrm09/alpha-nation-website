import type { Metadata } from "next";import { PageHero } from "@/components/SiteShell";import PublicCarriers from "@/components/PublicCarriers";
export const metadata: Metadata = {
  title: "Life Insurance Carrier Information | Alpha Nation",
  description: "Review carrier information and learn why product availability, licensing and eligibility must be confirmed for your state.",
  alternates: { canonical: "/carriers" },
};
export default function CarriersPage() { return <><PageHero eyebrow="CARRIER INFORMATION" title="Understand your options" description="This informational directory displays insurer names for general reference. A listing does not confirm an appointment, affiliation, endorsement, authority to represent an insurer or product availability in your state."/><section className="section"><div className="wrap"><h2>Insurer names shown for general reference</h2><p>These names are informational only and do not confirm an active appointment or product availability.</p><PublicCarriers/><div className="notice-card"><b>Important</b><p>A carrier appearing in this directory does not guarantee product availability, appointment authority, or eligibility in every state. A licensed professional will confirm applicable details.</p></div></div></section></>; }
