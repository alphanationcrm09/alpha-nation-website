import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "How Much Life Insurance Does a Family Need? | Alpha Nation",
  description: "Learn how U.S. families can estimate life insurance needs by considering income, debts, housing, childcare, education, savings and existing coverage.",
  alternates: { canonical: "/family-life-insurance-needs" },
};

const factors = [
  { title: "Income your household relies on", detail: "Estimate how much income would need to be replaced and for how many years. Consider whether a surviving partner could increase work hours or whether income needs would change over time." },
  { title: "Mortgage and other debts", detail: "Include a mortgage balance, car loans, credit cards and other obligations you would want the household to pay down. Decide whether the goal is to clear each debt or make payments manageable." },
  { title: "Childcare and education", detail: "Consider childcare, after-school care, education costs and other support children might need. Costs and timelines differ between families." },
  { title: "Final expenses and transition costs", detail: "Allow for funeral or memorial costs, travel, legal or administrative expenses and the practical costs of adjusting household arrangements." },
  { title: "Savings and existing protection", detail: "Review accessible savings, investments intended for this purpose, employer-provided coverage and individual policies. Check whether workplace coverage would continue after a job change." },
];

export default function Page() {
  return <>
    <PageHero eyebrow="LIFE INSURANCE PLANNING" title="How much life insurance does your family need?" description="A useful estimate starts with the financial responsibilities your household would face if your income or support were no longer available. There is no single coverage amount that fits every family." />
    <section className="section"><div className="wrap">
      <div className="section-heading"><p className="eyebrow">BUILD A PRACTICAL ESTIMATE</p><h2>Start with needs, then subtract resources.</h2><p className="lead">List the financial needs you want a policy to help address. Then subtract savings and existing coverage available for those same needs. The result is a planning estimate, not a recommended policy amount or an insurance quote.</p></div>
      <div className="product-detail-grid">
        <article><h3>Potential financial needs</h3><ul className="product-check-list">
          <li><span aria-hidden="true">+</span>Income replacement for a chosen number of years</li>
          <li><span aria-hidden="true">+</span>Mortgage, loans and other debts</li>
          <li><span aria-hidden="true">+</span>Childcare and education costs</li>
          <li><span aria-hidden="true">+</span>Final expenses and immediate household costs</li>
          <li><span aria-hidden="true">+</span>Ongoing support for a dependent or family member</li>
        </ul></article>
        <aside className="product-note"><p className="eyebrow">RESOURCES TO REVIEW</p><h3>Subtract resources available for those needs.</h3><ul>
          <li>Savings and investments you intend to use</li>
          <li>Existing individual life insurance</li>
          <li>Employer or group life coverage, accounting for its limitations</li>
          <li>Other dependable funds specifically available to the household</li>
        </ul></aside>
      </div>
    </div></section>
    <section className="section"><div className="wrap">
      <div className="section-heading"><p className="eyebrow">FAMILY CIRCUMSTANCES</p><h2>Five areas to include in your calculation.</h2></div>
      <div className="an-tool-grid">{factors.map((factor, index) => <article className="an-tool-card" key={factor.title}><span className="an-tool-index">{String(index + 1).padStart(2, "0")}</span><h3>{factor.title}</h3><p>{factor.detail}</p></article>)}</div>
    </div></section>
    <section className="section"><div className="wrap product-detail-grid">
      <article><p className="eyebrow">CHECK YOUR ASSUMPTIONS</p><h2>Questions to discuss as a family.</h2><ul className="product-check-list">
        <li><span aria-hidden="true">✓</span>Who depends on your income, caregiving or other support?</li>
        <li><span aria-hidden="true">✓</span>How long would each dependent need financial support?</li>
        <li><span aria-hidden="true">✓</span>Would the household keep the same home, or consider moving?</li>
        <li><span aria-hidden="true">✓</span>Which costs are already covered by savings or another policy?</li>
        <li><span aria-hidden="true">✓</span>What premium would remain affordable if household income changed?</li>
        <li><span aria-hidden="true">✓</span>Who should receive the benefit, and are beneficiary details current?</li>
      </ul></article>
      <aside className="product-note"><p className="eyebrow">AVOID COMMON MISTAKES</p><h3>Do not rely on a shortcut alone.</h3><p>A multiple of annual income can be a rough starting point, but it does not account for every household's debts, dependents, assets or future plans. Avoid counting the same expense twice, and do not assume employer coverage will remain available indefinitely.</p><p>Review the estimate when you have a major life change, such as a marriage, child, home purchase, job change or change in caregiving responsibilities.</p></aside>
    </div></section>
    <section className="section product-faq-section"><div className="wrap"><div className="section-heading"><p className="eyebrow">COMMON QUESTIONS</p><h2>Family life insurance planning FAQs.</h2></div><div className="product-faq-list">
      <details><summary>Is there a standard amount of life insurance every family needs?</summary><p>No. The amount depends on income, dependents, debts, savings, existing coverage, budget and the length of time support is needed.</p></details>
      <details><summary>Should I include my mortgage in the estimate?</summary><p>Include the mortgage if paying it down or helping the household maintain the home is one of your goals. Consider the outstanding balance and the household's ability to make future payments.</p></details>
      <details><summary>Does employer-provided life insurance count?</summary><p>It can be part of the picture, but review the benefit amount, eligibility and whether coverage continues if you leave the employer. Do not assume it is permanent or portable.</p></details>
      <details><summary>Should a stay-at-home parent have life insurance?</summary><p>Families can consider the economic value of caregiving and household services, including childcare, transportation and other support that would need to be replaced. Needs vary by household.</p></details>
      <details><summary>How often should I review my coverage?</summary><p>Review it after major family, financial or employment changes and periodically to confirm the amount, beneficiaries and policy details still fit your goals.</p></details>
      <details><summary>Does this calculation tell me what policy I will qualify for?</summary><p>No. It is a household planning exercise. Insurer underwriting, eligibility, product availability, premiums and policy terms are assessed separately.</p></details>
    </div></div></section>
    <section className="section"><div className="wrap"><div className="section-heading"><p className="eyebrow">RELATED RESOURCES</p><h2>Continue learning about life insurance.</h2></div><div className="an-tool-grid">
      <article className="an-tool-card"><h3>Life insurance basics</h3><p>Review common policy purposes and questions to consider.</p><Link href="/life-insurance">Read the life insurance guide ↗</Link></article>
      <article className="an-tool-card"><h3>Term vs. whole life</h3><p>Compare coverage duration, premiums and policy features.</p><Link href="/term-vs-whole-life">Compare policy types ↗</Link></article>
      <article className="an-tool-card"><h3>Coverage calculator</h3><p>Use the available calculator as an additional planning reference.</p><Link href="/calculator">Open the calculator ↗</Link></article>
      <article className="an-tool-card"><h3>Frequently asked questions</h3><p>Find more answers about coverage and applications.</p><Link href="/faq">Browse insurance FAQs ↗</Link></article>
    </div></div></section>
    <section className="product-cta"><div className="wrap"><div><p className="eyebrow">TAKE THE NEXT STEP</p><h2>Discuss your household's coverage questions.</h2><p>Request information about options available in your state and ask to be connected with an appropriately licensed professional where available.</p></div><Link className="button button-light" href="/quote">Request information ↗</Link></div></section>
    <section className="section"><div className="wrap"><p className="legal-note">This page provides general educational information only. It is not financial, legal or insurance advice, an offer, quote, application or guarantee of coverage. The calculation is not a substitute for a full review of your circumstances. Licensing, carrier appointments, products, eligibility, terms and pricing vary by state and insurer. Only the issuing insurer can approve and issue a policy.</p></div></section>
  </>;
}
