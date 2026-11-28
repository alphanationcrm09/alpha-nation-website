import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "Life Insurance Pricing: What Affects Costs? | Alpha Nation",
  description:
    "Learn what affects life insurance premiums, including age, health, tobacco use, coverage amount, policy type and state. Compare policy details before requesting information.",
  alternates: { canonical: "/pricing" },
};

const factors = [
  ["Age", "Age is one factor insurers consider. The effect of age on eligibility and premiums depends on the product and insurer."],
  ["Health and medical history", "Some policies ask health questions, require medical information or use other underwriting methods. Requirements differ by product."],
  ["Coverage amount", "The amount of insurance requested affects the premium. Consider the financial need the coverage is intended to address."],
  ["Policy type and term", "Term life and permanent life insurance have different coverage structures and premium patterns. Term length also matters for term coverage."],
  ["Tobacco and other risk factors", "Tobacco use and other information requested during underwriting can affect eligibility and pricing."],
  ["Insurer and state", "Insurers set their own products, underwriting rules and rates. Availability and approved policy terms also vary by state."],
];

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="PRICING INFORMATION"
        title="What affects life insurance costs?"
        description="Life insurance does not have one standard price. A premium depends on the applicant, the type and amount of coverage, policy details, underwriting and the insurer."
      />
      <section className="section">
        <div className="wrap">
          <div className="section-heading">
            <h2>Factors that influence premiums</h2>
            <p>Insurers assess different details when reviewing an application. These are common factors, not a promise of approval or a specific rate.</p>
          </div>
          <div className="card-grid">
            {factors.map(([heading, description]) => (
              <article className="info-card" key={heading}>
                <h3>{heading}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>

          <div className="content-section">
            <h2>Compare more than the monthly premium</h2>
            <p>When reviewing options, compare the same coverage amount and, where relevant, the same term length. Read the policy details and check:</p>
            <ul>
              <li>Whether premiums are guaranteed or can change under the contract.</li>
              <li>How long coverage lasts and what happens at the end of a term.</li>
              <li>Whether the policy has exclusions, waiting periods or graded benefits.</li>
              <li>Any riders, fees or other features included in the quoted premium.</li>
              <li>What happens if a payment is missed or the policy is changed.</li>
            </ul>
            <p>A lower initial premium does not automatically mean a policy is the better fit. Review the full contract, benefits, limitations and long-term cost.</p>
          </div>

          <div className="content-section">
            <h2>Why prices differ between policy types</h2>
            <p>Term life insurance provides coverage for a selected period, while whole life and other permanent policies have different features and cost structures. Final expense policies are generally designed for smaller amounts of life coverage, but eligibility, benefits and premium arrangements vary by policy.</p>
            <p>Learn more about <Link href="/term-life">term life insurance</Link>, <Link href="/whole-life">whole life insurance</Link>, and <Link href="/final-expense">final expense insurance</Link> before comparing options.</p>
          </div>

          <div className="content-section">
            <h2>Request information based on your needs</h2>
            <p>Share the type of coverage you are researching and your state. A properly licensed professional, where available, can explain options and confirm current product details, eligibility and pricing. Submitting an inquiry is not an application, quote, approval or guarantee of coverage.</p>
            <p>For related guidance, read our <Link href="/term-vs-whole-life">term vs. whole life comparison</Link>, <Link href="/burial-insurance-cost">burial insurance cost guide</Link> and <Link href="/faq">insurance FAQs</Link>.</p>
          </div>

          <div className="closing-cta inline-cta">
            <h2>Have questions about coverage options?</h2>
            <p>Request information about products and availability in your state.</p>
            <Link className="button" href="/quote">Request information</Link>
          </div>
          <p className="fine-print">Information on this page is educational and is not an offer of insurance, a quote or a recommendation to purchase a particular policy. Products, rates, underwriting, licensing requirements and availability vary by insurer and state. Review official policy documents before making a decision.</p>
        </div>
      </section>
    </>
  );
}
