import type { Metadata } from "next";
import ProductLanding from "@/components/ProductLanding";

export const metadata: Metadata = {
  title: "Medicare Information and Consumer Resources | Alpha Nation",
  description: "Understand Medicare coverage paths, compare official plan information and review Medicare's rules for plan marketing and agent contact.",
  alternates: { canonical: "/medicare" },
};

export default function Page() {
  return <ProductLanding
    eyebrow="MEDICARE INFORMATION"
    title="Understand Medicare choices before discussing a plan."
    description="Explore Original Medicare, Medicare Advantage, Part D and Medigap basics, and use official Medicare resources to compare options."
    introTitle="Begin with the coverage paths and official information."
    intro="Medicare is a federal health insurance program with different coverage paths and rules. People may have Original Medicare with optional supplemental and drug coverage, or choose a Medicare Advantage plan that provides Medicare-covered benefits through a private plan. Availability, costs, provider networks and benefits vary by location and plan. Alpha Nation is not Medicare, CMS or a government agency."
    benefits={[
      "Understand the difference between Original Medicare and Medicare Advantage.",
      "Review whether you need prescription drug coverage and how Part D works.",
      "Compare provider networks, covered services, premiums, cost sharing and out-of-pocket limits.",
      "Check enrollment periods and whether a life event affects your enrollment options.",
      "Use Medicare.gov to compare plans and confirm details before making a decision."
    ]}
    considerations={[
      "Plan availability, premiums, provider networks, drug coverage and benefits vary by county and contract year.",
      "A plan's marketing material is not a substitute for its Evidence of Coverage and official Medicare information.",
      "Agents and brokers must follow Medicare marketing rules, including permission-to-contact and appointment-scope requirements.",
      "Do not provide bank account or credit card details merely to receive a quote or general information.",
      "Only a properly licensed and authorized professional can discuss or enroll you in products where permitted."
    ]}
    faq={[
      { q: "What is the difference between Original Medicare and Medicare Advantage?", a: "Original Medicare is Part A and Part B coverage administered by the federal government. Medicare Advantage is an alternative way to receive Medicare-covered benefits through a private plan approved by Medicare. Costs, networks and additional benefits vary." },
      { q: "Do I need Part D prescription drug coverage?", a: "Part D helps cover prescription drugs. Whether and how to enroll depends on your existing coverage, eligibility and circumstances. Review official Medicare guidance before deciding." },
      { q: "Can someone call me about a Medicare plan?", a: "Medicare has rules about how plans and representatives may contact people. A plan or representative generally cannot call or text you about plan marketing unless you are already a member or you gave permission. Review the official rules before sharing information." },
      { q: "Where can I compare Medicare plans?", a: "Use the official Medicare Plan Finder at Medicare.gov to compare plan options, costs and coverage in your area." },
      { q: "Is Alpha Nation part of Medicare?", a: "No. Alpha Nation is not Medicare, CMS or a government agency. Official program information and enrollment resources are available at Medicare.gov." }
    ]}
    resources={[
      { title: "Medicare Plan Finder and helpful tools", description: "Use official Medicare tools to compare coverage options and plans in your area.", url: "https://www.medicare.gov/basics/get-started-with-medicare/using-medicare/helpful-tools" },
      { title: "Medicare plan marketing rules", description: "Read the official rules about how Medicare plans and representatives may contact and market to you.", url: "https://www.medicare.gov/health-drug-plans/health-plans/your-coverage-options/plan-marketing-rules" }
    ]}
    resourceHeading="Official Medicare resources"
    resourceIntro="Medicare.gov is the authoritative source for program information, plan comparisons and consumer protections."
  />;
}
