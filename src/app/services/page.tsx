import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "Insurance and Consumer Services | Alpha Nation",
  description: "Explore Alpha Nation's educational resources for life, final expense, home, mortgage protection, auto, ACA, Medicare, solar and debt settlement inquiries.",
  alternates: { canonical: "/services" },
};

const services = [
  ["Life Insurance", "/life-insurance", "Understand term and permanent coverage and the questions to ask before comparing policies."],
  ["Final Expense", "/final-expense", "Learn about final expense coverage, policy terms and factors that affect eligibility and cost."],
  ["Home Insurance", "/home-insurance", "Review dwelling, belongings, liability, deductibles and common homeowners policy exclusions."],
  ["Mortgage Protection", "/mortgage-protection", "Understand how life insurance may help a household manage mortgage responsibilities."],
  ["Term Life Insurance", "/term-life", "Explore temporary life coverage, term length, premiums and policy conversion questions."],
  ["Whole Life Insurance", "/whole-life", "Learn about permanent coverage, premiums, cash value and policy contract details."],
  ["Auto Insurance", "/auto-insurance", "Compare liability, collision, comprehensive, deductibles and state requirements."],
  ["ACA Health Insurance", "/aca-health-insurance", "Find official Marketplace resources and understand enrollment and plan comparisons."],
  ["Medicare", "/medicare", "Review Medicare coverage paths, plan comparisons and consumer marketing protections."],
  ["Solar", "/solar", "Explore home suitability, utility rules, financing and questions to ask a solar provider."],
  ["Debt Settlement", "/debt-settlement", "Understand settlement risks, consumer alternatives and questions to ask before signing."],
];

export default function ServicesPage() {
  return <>
    <PageHero eyebrow="SERVICES & RESOURCES" title="Start with clear information about the option you are exploring." description="Browse educational guides, compare the questions that matter and decide whether you want to request a conversation. Availability and follow-up depend on the product, state and participating provider." />
    <section className="section"><div className="wrap"><div className="an-tool-grid">{services.map(([name, href, description], index) => <article className="an-tool-card" key={href}><span className="an-tool-index">{String(index + 1).padStart(2, "0")}</span><h2>{name}</h2><p>{description}</p><Link href={href}>Explore information <span aria-hidden="true">↗</span></Link></article>)}</div><p className="small-note">Alpha Nation is not an insurer or government agency. We do not issue policies, determine benefits or guarantee eligibility. Where available and with the separate permission you choose to provide, a request may be referred to a participating licensed professional or service provider.</p></div></section>
  </>;
}
