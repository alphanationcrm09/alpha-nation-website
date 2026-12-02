import type { Metadata } from "next";
import ProductLanding from "@/components/ProductLanding";

export const metadata: Metadata = {
  title: "Auto Insurance Guide and Coverage Questions | Alpha Nation",
  description: "Learn about auto liability, collision, comprehensive, deductibles, state requirements and questions to ask when comparing car insurance.",
  alternates: { canonical: "/auto-insurance" },
};

export default function Page() {
  return <ProductLanding
    eyebrow="AUTO INSURANCE"
    title="Understand the protection behind your auto policy."
    description="Review common auto insurance coverages, state requirements, deductibles and the details to compare before choosing a policy."
    introTitle="Compare the coverage, not only the premium."
    intro="Auto insurance policies combine different protections and exclusions. Depending on the state and policy, coverage can include bodily injury and property damage liability, uninsured or underinsured motorist protection, medical payments or personal injury protection, collision and comprehensive coverage. State rules, insurer underwriting and policy wording matter."
    benefits={[
      "Check the minimum liability limits and other insurance requirements in your state.",
      "Compare bodily injury, property damage and uninsured or underinsured motorist limits.",
      "Review whether collision and comprehensive coverage fit the vehicle and your finances.",
      "Compare deductibles, rental reimbursement, roadside assistance and other optional coverages.",
      "Use the same drivers, vehicles, limits and deductibles when comparing quotes from different insurers."
    ]}
    considerations={[
      "Required coverages and minimum limits differ by state.",
      "Premiums can depend on driving history, vehicle, location, usage, selected limits and insurer rating rules.",
      "A lower premium can come with higher deductibles or lower limits; review the declarations page and exclusions.",
      "Only the insurer can confirm eligibility, issue a policy and determine claim coverage under the contract.",
      "Verify that the insurer and producer are authorized in your state before purchasing."
    ]}
    faq={[
      { q: "What does auto liability insurance cover?", a: "Liability coverage can pay for covered bodily injury or property damage for which an insured driver is legally responsible, up to the policy limits. It does not generally pay to repair the insured driver's own vehicle." },
      { q: "What is the difference between collision and comprehensive?", a: "Collision generally applies to covered damage from a collision with another vehicle or object. Comprehensive generally applies to specified non-collision losses such as theft, fire or certain weather events. Exact terms and exclusions are in the policy." },
      { q: "Is auto insurance required?", a: "Most states require drivers to demonstrate financial responsibility, often through auto liability insurance, but requirements and accepted alternatives vary by state." },
      { q: "What affects an auto insurance premium?", a: "Insurers may consider the vehicle, drivers, driving history, location, mileage or use, coverage limits, deductibles and other rating factors permitted by state law." },
      { q: "Should I choose the lowest deductible?", a: "A lower deductible generally means you pay less out of pocket for a covered claim but can increase the premium. Choose an amount you could reasonably afford and compare the total policy cost." }
    ]}
    resources={[
      { title: "NAIC Consumers Guide to Auto Insurance", description: "An independent guide to auto policy coverages, shopping, premiums and questions to ask an insurer or agent.", url: "https://content.naic.org/consumer/auto-insurance.htm" },
      { title: "State insurance departments", description: "Find your state insurance department for local rules, consumer information and license verification.", url: "https://content.naic.org/state-insurance-departments" }
    ]}
    resourceHeading="Independent auto insurance resources"
    resourceIntro="Review consumer guidance from the National Association of Insurance Commissioners and your state insurance department."
  />;
}
