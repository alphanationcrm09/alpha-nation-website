import type { Metadata } from "next";
import ProductLanding from "@/components/ProductLanding";

export const metadata: Metadata = {
  title: "ACA Health Insurance Marketplace Guide | Alpha Nation",
  description: "Learn how ACA Marketplace coverage works, what to compare in health plans and where to check eligibility and enrollment information.",
  alternates: { canonical: "/aca-health-insurance" },
};

export default function Page() {
  return <ProductLanding
    eyebrow="ACA HEALTH INSURANCE"
    title="Understand your health coverage options through the Marketplace."
    description="Explore the basics of ACA Marketplace coverage and the details to compare before choosing a plan."
    introTitle="Compare the plan details, not only the monthly premium."
    intro="The Health Insurance Marketplace offers private health plans for people who meet the applicable requirements. Plan choices, provider networks, covered services, drug formularies, out-of-pocket costs and enrollment opportunities can vary by location and personal circumstances. Eligibility for financial assistance must be determined through the official Marketplace process."
    benefits={[
      "Compare monthly premiums with deductibles and other out-of-pocket costs.",
      "Check whether preferred doctors, hospitals and pharmacies are in a plan's network.",
      "Review prescription drug coverage and the plan's formulary.",
      "Understand covered services, referrals and prior authorization rules.",
      "Use the official Marketplace to check eligibility and any financial assistance."
    ]}
    considerations={[
      "Marketplace eligibility, plan availability and financial assistance are determined under current federal rules and the official application process.",
      "Having Medicare generally affects whether a person can enroll in a Marketplace plan. Check official guidance before applying.",
      "Coverage and provider networks vary by plan and service area.",
      "Enrollment opportunities and effective dates depend on the applicable enrollment period and qualifying life events.",
      "Do not share Social Security numbers, medical records or detailed health information in this website inquiry form."
    ]}
    faq={[
      { q: "What is ACA Marketplace coverage?", a: "It is private health insurance offered through the federal or state Marketplace. The Marketplace application is used to determine available plans and potential financial assistance." },
      { q: "Can I choose any plan in the United States?", a: "No. Plans and networks are tied to service areas and location. Options differ by ZIP code and state." },
      { q: "Will I qualify for a subsidy or tax credit?", a: "That depends on current rules and information in the official Marketplace application. Alpha Nation's website does not determine eligibility or promise financial assistance." },
      { q: "Can someone with Medicare enroll in a Marketplace plan?", a: "Medicare coverage affects Marketplace eligibility. Review the current official HealthCare.gov guidance before making a decision." }
    ]}
    resources={[
      { title: "HealthCare.gov eligibility guide", description: "Use the official Marketplace to review eligibility and the application process.", url: "https://www.healthcare.gov/quick-guide/eligibility/" },
      { title: "HealthCare.gov plan comparison", description: "Review how to compare health plans, costs and coverage details.", url: "https://www.healthcare.gov/choose-a-plan/" },
      { title: "HealthCare.gov", description: "Visit the official Marketplace for current enrollment and application information.", url: "https://www.healthcare.gov/" }
    ]}
  />;
}
