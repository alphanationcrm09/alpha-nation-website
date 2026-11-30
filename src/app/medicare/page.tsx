import type { Metadata } from "next";
import ProductLanding from "@/components/ProductLanding";

export const metadata: Metadata = {
  title: "Medicare Coverage Options Guide | Alpha Nation",
  description: "Understand Original Medicare, Medicare Advantage, Part D and Medigap, and review official resources before discussing plan options.",
  alternates: { canonical: "/medicare" },
};

export default function Page() {
  return <ProductLanding
    eyebrow="MEDICARE"
    title="Understand the main ways to get Medicare coverage."
    description="Learn the basic differences between Original Medicare, Medicare Advantage, prescription drug coverage and supplemental insurance."
    introTitle="The right questions depend on the coverage you have now."
    intro="Original Medicare includes Part A and Part B. People can also consider prescription drug coverage through Part D and supplemental coverage such as Medigap. Medicare Advantage is another way to receive Medicare-covered benefits through a Medicare-approved private plan. Plan availability, networks, costs and enrollment rights vary."
    benefits={[
      "Identify whether you currently have Original Medicare or a Medicare Advantage plan.",
      "Review Part A, Part B and prescription drug coverage needs.",
      "Check provider networks, service areas and out-of-pocket costs.",
      "Understand how Medigap differs from Medicare Advantage.",
      "Use Medicare.gov to compare current options and confirm enrollment periods."
    ]}
    considerations={[
      "Medicare plan choices and availability can vary by county and service area.",
      "Medicare marketing and enrollment are subject to specific federal requirements. Only appropriately licensed and authorized professionals may discuss or enroll consumers in relevant products.",
      "Do not share Medicare numbers, Social Security numbers, diagnoses or medical records in this website inquiry form.",
      "Changing coverage can affect provider access, prescription coverage and out-of-pocket costs. Review the official plan documents.",
      "Enrollment periods and eligibility depend on the individual's circumstances and current Medicare rules."
    ]}
    faq={[
      { q: "What is Original Medicare?", a: "Original Medicare includes Part A (hospital insurance) and Part B (medical insurance). People may consider separate Part D prescription drug coverage and supplemental coverage." },
      { q: "What is Medicare Advantage?", a: "Medicare Advantage, also known as Part C, is a Medicare-approved private plan that provides an alternative way to receive Part A and Part B benefits. Many plans also include Part D. Network and plan rules vary." },
      { q: "Is Medigap the same as Medicare Advantage?", a: "No. Medigap is supplemental insurance that can help pay certain out-of-pocket costs in Original Medicare. Medicare Advantage is an alternative way to receive Medicare benefits through a private plan." },
      { q: "Can Alpha Nation tell me which plan to choose?", a: "This website provides general information only. Any plan discussion must be handled by a professional properly licensed and authorized for the product and service area, using current plan information." }
    ]}
    resources={[
      { title: "Medicare coverage options", description: "Compare Original Medicare and Medicare Advantage using official Medicare information.", url: "https://www.medicare.gov/basics/get-started-with-medicare/get-more-coverage/your-coverage-options" },
      { title: "Parts of Medicare", description: "Review Part A, Part B, Part C and Part D.", url: "https://www.medicare.gov/basics/get-started-with-medicare/medicare-basics/parts-of-medicare" },
      { title: "Medicare.gov", description: "Use the official source for current plan and enrollment information.", url: "https://www.medicare.gov/" }
    ]}
  />;
}
