import type { Metadata } from "next";
import ProductLanding from "@/components/ProductLanding";

export const metadata: Metadata = {
  title: "Residential Solar Energy Options Guide | Alpha Nation",
  description: "Learn what to review before considering home solar, including roof suitability, utility rules, equipment, financing, warranties and installer questions.",
  alternates: { canonical: "/solar" },
};

export default function Page() {
  return <ProductLanding
    eyebrow="RESIDENTIAL SOLAR"
    title="Explore the questions to ask before going solar."
    description="Understand the practical factors behind a home solar project, from roof suitability and utility rules to equipment, financing and warranties."
    introTitle="A solar proposal should be checked from every angle."
    intro="A residential solar project depends on the home, roof condition, local sunlight, utility rules, equipment, installation work and the agreement used to pay for the system. Options can include purchasing a system, financing it, leasing equipment or entering a power purchase agreement. Alpha Nation does not install solar equipment or guarantee savings; any provider, price or project terms must be verified directly."
    benefits={[
      "Check roof age, condition, shading and whether repairs may be needed before installation.",
      "Review recent electricity bills and how your utility credits or compensates exported power.",
      "Compare equipment specifications, warranties, installer experience and maintenance responsibilities.",
      "Understand whether a proposal is a purchase, loan, lease or power purchase agreement.",
      "Ask how system performance, monitoring, roof penetrations, insurance and removal are handled."
    ]}
    considerations={[
      "Savings depend on system cost, energy use, local electricity rates, utility policies, financing and actual system performance.",
      "Tax incentives and state or utility programs change; verify current eligibility with official sources and a qualified tax professional.",
      "A lease or power purchase agreement can have different ownership, transfer and home-sale conditions from a purchased system.",
      "Do not rely on a salesperson's estimate alone; read the full contract and compare independent proposals.",
      "Alpha Nation is not a solar installer, utility, lender or tax adviser."
    ]}
    faq={[
      { q: "Is every home suitable for solar panels?", a: "No. Roof condition, age, shading, orientation, local rules and utility arrangements can affect suitability. A qualified installer should inspect the property and explain any assumptions." },
      { q: "Will solar eliminate my electricity bill?", a: "Not necessarily. Utility fixed charges, usage patterns, seasonal production, export-credit rules and system size can leave a remaining bill. Review the utility's current tariff and the proposal assumptions." },
      { q: "What is the difference between a solar lease and a purchase?", a: "With a purchase, the homeowner generally owns the system after payment or financing. A lease or power purchase agreement has different ownership, payment, maintenance and home-sale terms. Read the contract carefully." },
      { q: "Are tax credits guaranteed?", a: "No. Incentives depend on current law, project details and individual eligibility. Confirm current information with official government sources and a qualified tax professional." },
      { q: "What should I ask an installer?", a: "Ask about licensing, insurance, equipment, warranties, expected production, utility interconnection, roof work, maintenance, contract cancellation and what happens if you sell the home." }
    ]}
    resources={[{ title: "U.S. Department of Energy Homeowner’s Guide to Solar", description: "Independent guidance about home suitability, system options and questions to consider before installing solar.", url: "https://www.energy.gov/cmei/systems/homeowners-guide-solar" }]}
    resourceHeading="Independent solar consumer resources"
    resourceIntro="Review the U.S. Department of Energy's homeowner guidance before comparing a provider's proposal."
  />;
}
