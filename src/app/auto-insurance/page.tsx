import type { Metadata } from "next";
import ProductLanding from "@/components/ProductLanding";

export const metadata: Metadata = {
  title: "Auto Insurance Coverage Guide in the U.S. | Alpha Nation",
  description: "Learn about auto liability, collision, comprehensive and other coverage options. State requirements, policy terms and availability vary.",
  alternates: { canonical: "/auto-insurance" },
};

export default function Page() {
  return <ProductLanding
    eyebrow="AUTO INSURANCE"
    title="Understand the coverage choices that protect drivers and vehicles."
    description="Explore common auto insurance coverages, state requirements, deductibles and policy details before requesting information."
    introTitle="Auto policies combine different types of protection."
    intro="Auto insurance can include liability coverage for injuries or property damage you cause, protection for your own vehicle, and other options such as uninsured or underinsured motorist coverage. State laws, loan or lease terms, vehicle use and the policy contract affect what is required or available."
    benefits={[
      "Check the minimum insurance requirements in the state where the vehicle is registered.",
      "Understand bodily injury and property damage liability limits.",
      "Compare collision and comprehensive coverage and their deductibles.",
      "Review uninsured or underinsured motorist coverage where available.",
      "Confirm which drivers and vehicles need to be listed on the policy."
    ]}
    considerations={[
      "Required coverages and minimum limits differ by state. Verify current requirements with the relevant state regulator.",
      "Collision generally relates to damage from a collision; comprehensive generally relates to specified non-collision events. Policy definitions and exclusions apply.",
      "A lender or leasing company might require physical-damage coverage even when state law does not.",
      "Premiums and eligibility can depend on driving history, location, vehicle, use, selected limits and insurer rules.",
      "Review exclusions, listed drivers, deductibles and claims procedures before accepting a policy."
    ]}
    faq={[
      { q: "What does auto liability insurance do?", a: "Liability coverage can help pay eligible claims for bodily injury or property damage you cause to others, subject to the policy limits and conditions." },
      { q: "What is the difference between collision and comprehensive?", a: "Collision generally covers specified damage from a collision. Comprehensive generally covers specified non-collision losses such as theft, fire or certain weather events. Exact covered causes and exclusions depend on the contract." },
      { q: "Is auto insurance required in every state?", a: "Most states require some form of financial responsibility or auto coverage, but requirements and accepted proof differ. Check the laws and guidance for the state where the vehicle is registered." },
      { q: "Does a car loan affect coverage choices?", a: "A lender or lessor may require collision and comprehensive coverage while the vehicle is financed or leased. Review the loan or lease agreement." }
    ]}
    resources={[
      { title: "NAIC Auto Insurance Consumer Guide", description: "Read about liability, property damage, optional coverages and consumer shopping considerations.", url: "https://content.naic.org/consumer/auto-insurance.htm" },
      { title: "NAIC Auto Insurance Coverage Overview", description: "Review the National Association of Insurance Commissioners' summary of common auto coverages.", url: "https://content.naic.org/insurance-topics/auto-insurance" },
      { title: "State insurance departments", description: "Find your state insurance department for state-specific auto insurance information.", url: "https://content.naic.org/state-insurance-departments" }
    ]}
  />;
}
