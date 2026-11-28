import type { Metadata } from "next";
import Link from "next/link";
import ProductLanding from "@/components/ProductLanding";

export const metadata: Metadata = {
  title: "Life Insurance Guidance for U.S. Families | Alpha Nation",
  description: "Explore life insurance basics, estimate family coverage needs and compare questions about term and permanent coverage with a properly licensed professional.",
  alternates: { canonical: "/life-insurance" },
};

export default function Page() {
  return <>
    <ProductLanding
      eyebrow="LIFE INSURANCE"
      title="Protection for the people who count on you."
      description="Explore life insurance and learn how coverage may help your family manage financial responsibilities if you are no longer there."
      introTitle="A financial safety net shaped around your life."
      intro="Life insurance is designed to provide a death benefit to the people you name if the insured person dies while the policy is in force. The right policy depends on your family, financial responsibilities, budget, health, age and goals. Alpha Nation helps you start an informed conversation about available options."
      benefits={[
        "Who depends on your income today?",
        "How much time would your family need to adjust financially?",
        "What debts, mortgage balance or education costs should be considered?",
        "Who should receive the benefit, and are beneficiary details up to date?",
        "Would temporary or lifelong protection better match your goal?",
      ]}
      considerations={[
        "Premiums and eligibility depend on age, health, coverage amount, product and underwriting.",
        "A quote or estimate is not an offer of insurance or a guarantee of approval.",
        "Policy exclusions, limitations, riders and cash-value features vary by contract.",
        "Only the issuing insurer can approve, issue, amend or pay benefits under a policy.",
      ]}
      faq={[
        { q: "What does life insurance do?", a: "A life insurance policy pays a death benefit to named beneficiaries if the insured dies while coverage is active and policy conditions are met." },
        { q: "How much coverage should I consider?", a: "A starting estimate includes income replacement, mortgage and other debts, education and final expenses, less savings and existing coverage. The amount should reflect your own circumstances." },
        { q: "Does every policy require a medical exam?", a: "No single rule applies to every product. Some policies use health questions and data checks; others require an exam or additional underwriting. Requirements vary by insurer and product." },
        { q: "Can I change my beneficiaries?", a: "Beneficiary changes are generally handled by the issuing insurance carrier using its required forms and procedures. Check your policy documents or contact the carrier." },
      ]}
    />
    <section className="section"><div className="wrap">
      <div className="section-heading"><p className="eyebrow">FAMILY COVERAGE PLANNING</p><h2>Estimate the financial protection your household might need.</h2><p className="lead">Review income, debts, housing, childcare, education, savings and existing coverage before comparing policy options.</p></div>
      <div className="an-tool-grid"><article className="an-tool-card"><h3>Family life insurance needs guide</h3><p>Work through the main household expenses and resources to build a starting estimate.</p><Link href="/family-life-insurance-needs">Read the family coverage guide ↗</Link></article></div>
    </div></section>
    <section className="section"><div className="wrap">
      <div className="section-heading"><p className="eyebrow">INDEPENDENT CONSUMER RESOURCES</p><h2>Review trusted life insurance information.</h2><p className="lead">Use these independent resources to understand policy choices, check insurer information and find your state insurance department.</p></div>
      <div className="an-tool-grid">
        <article className="an-tool-card"><h3>NAIC Life Insurance Buyer’s Guide</h3><p>A consumer guide to understanding life insurance policies and questions to consider before buying.</p><a href="https://content.naic.org/sites/default/files/publication-lig-lp-consumer-life.pdf" target="_blank" rel="noopener noreferrer">Read the NAIC Buyer’s Guide ↗</a></article>
        <article className="an-tool-card"><h3>State insurance departments</h3><p>Find the insurance department for your state for local consumer information and assistance.</p><a href="https://content.naic.org/state-insurance-departments" target="_blank" rel="noopener noreferrer">Find your state insurance department ↗</a></article>
        <article className="an-tool-card"><h3>NAIC Consumer Life Company Locator</h3><p>Use this resource to help identify life insurance companies and locate company information.</p><a href="https://content.naic.org/consumer_life_co_locator.htm" target="_blank" rel="noopener noreferrer">Open the Consumer Life Company Locator ↗</a></article>
      </div>
      <p className="small-note">These are independent consumer resources. Their inclusion does not mean the NAIC endorses Alpha Nation, any insurance company, policy or professional.</p>
    </div></section>
  </>;
}
