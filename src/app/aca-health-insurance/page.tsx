import type { Metadata } from "next";
import ProductLanding from "@/components/ProductLanding";

export const metadata: Metadata = {
  title: "ACA Marketplace Health Insurance Guide | Alpha Nation",
  description: "Understand Affordable Care Act Marketplace health coverage, enrollment periods, premium tax credits, plan categories and official enrollment resources.",
  alternates: { canonical: "/aca-health-insurance" },
};

export default function Page() {
  return <ProductLanding
    eyebrow="ACA HEALTH INSURANCE"
    title="Explore health coverage through the Marketplace."
    description="Learn how Affordable Care Act Marketplace coverage works and where to check enrollment options, financial assistance and plan details."
    introTitle="Start with official Marketplace information."
    intro="The Affordable Care Act created health insurance Marketplaces where eligible people can compare private health plans and apply for financial assistance. Enrollment options, available plans, premiums and assistance depend on your state, household details and current rules. Alpha Nation is not HealthCare.gov and does not determine eligibility or enroll you through this information page."
    benefits={[
      "Check whether your state uses the federal Marketplace or a state-based Marketplace.",
      "Review the current Open Enrollment dates and whether a qualifying life event gives you a Special Enrollment Period.",
      "Compare monthly premiums, deductibles, out-of-pocket maximums, provider networks and covered prescriptions.",
      "Use accurate household and income information when checking eligibility for premium tax credits or other assistance.",
      "Confirm the plan's effective date and first-premium requirements directly with the Marketplace or insurer."
    ]}
    considerations={[
      "Enrollment periods and eligibility rules can change; verify current dates on HealthCare.gov or your state Marketplace.",
      "Financial assistance depends on household and tax information and can be reconciled under federal tax rules.",
      "A plan's provider network, drug formulary, deductible and out-of-pocket costs can differ even within the same metal category.",
      "A request for information does not establish eligibility, enroll you in a plan or guarantee a subsidy.",
      "Do not share Social Security numbers, financial account details or health records through this public inquiry form."
    ]}
    faq={[
      { q: "What is ACA Marketplace insurance?", a: "It is individual or family health coverage offered through a federal or state Health Insurance Marketplace under Affordable Care Act rules. Plan availability and terms vary by location and year." },
      { q: "Can I enroll at any time?", a: "Generally, people enroll during an annual Open Enrollment Period or during a Special Enrollment Period if they qualify after certain life events. Check the current official Marketplace dates and eligibility rules." },
      { q: "Can I qualify for financial help?", a: "Some households qualify for premium tax credits or other assistance based on factors such as household size, income, state and access to other coverage. Only the Marketplace can determine eligibility from an application." },
      { q: "What should I compare between plans?", a: "Review premiums, deductibles, copayments, coinsurance, out-of-pocket maximums, provider networks, prescription coverage and the plan's Summary of Benefits and Coverage." },
      { q: "Where do I apply?", a: "Use HealthCare.gov or the official Marketplace for your state. You can also find local enrollment assistance through official Marketplace resources." }
    ]}
    resources={[
      { title: "HealthCare.gov enrollment dates and deadlines", description: "Check current Open Enrollment and Special Enrollment Period information from the official federal Marketplace.", url: "https://www.healthcare.gov/quick-guide/dates-and-deadlines/" },
      { title: "HealthCare.gov", description: "Review official Marketplace coverage information and how to apply.", url: "https://www.healthcare.gov/" }
    ]}
    resourceHeading="Official Marketplace resources"
    resourceIntro="Use HealthCare.gov or your state-based Marketplace to verify current rules, eligibility and enrollment options."
  />;
}
