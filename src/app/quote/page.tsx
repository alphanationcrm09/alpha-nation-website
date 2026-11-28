import type { Metadata } from "next";
import { PageHero } from "@/components/SiteShell";
import QuoteJourney from "@/components/QuoteJourney";
export const metadata: Metadata = { title: "Request Insurance Information | Alpha Nation", description: "Request information about life, final expense, home or auto insurance. Share your state and coverage goals to receive a follow-up about options available in your area.", alternates: { canonical: "/quote" } };
export default function QuotePage() { return <><PageHero eyebrow="EXPLORE COVERAGE OPTIONS" title="A few details. A clearer next step." description="Tell us what kind of protection you are considering. We will use your request to help direct you to an appropriately licensed professional."/><section className="section quote-page-section"><div className="wrap quote-page-wrap"><QuoteJourney/></div></section></>; }
