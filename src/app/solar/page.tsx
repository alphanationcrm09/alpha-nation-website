import type { Metadata } from "next";
import ServiceLanding from "@/components/ServiceLanding";

export const metadata: Metadata = {
  title: "Home Solar Information and Consultation | Alpha Nation",
  description: "Learn what to compare when exploring home solar, including system ownership, financing, installer terms, utility rules and local incentives.",
  alternates: { canonical: "/solar" },
};

export default function Page() {
  return <ServiceLanding
    eyebrow="SOLAR"
    title="Explore residential solar with the right questions in hand."
    description="Understand the practical details to compare when considering a solar installation or consultation."
    introTitle="A solar proposal should be specific to the property and contract."
    intro="Residential solar systems can involve equipment purchases, loans, leases or power purchase agreements. System output, roof suitability, utility rules, financing terms, warranties and local incentives vary. A proposal should explain the system design, ownership, total costs and the assumptions behind any projected bill or savings estimate."
    considerations={[
      "Ask who owns the equipment and who is responsible for maintenance and repairs.",
      "Compare the total contract cost, financing charges, escalators, fees and early termination terms.",
      "Review estimated production assumptions, shading, roof condition and equipment warranties.",
      "Ask how utility billing, net metering or export compensation works in your service area.",
      "Verify installer licensing, permits, insurance and references independently.",
      "Treat tax credits and local incentives as conditional; verify current eligibility with official sources or a qualified tax professional."
    ]}
    faq={[
      { q: "Will solar eliminate my electricity bill?", a: "Not necessarily. Utility charges, fixed fees, energy use, weather, system output and local billing rules can affect the amount you still owe. Do not rely on a guaranteed savings claim." },
      { q: "Should I buy, lease or finance a solar system?", a: "Each option has different ownership, payment, maintenance, transfer and contract terms. Compare the complete written agreement and consider how it affects a future home sale." },
      { q: "Are incentives available in every state?", a: "Incentives and utility programs vary by location and can change. Confirm current availability directly with official federal, state, local and utility sources." },
      { q: "What should I review before signing?", a: "Review the system size, production assumptions, full cost, financing or lease terms, warranties, roof work, permits, utility rules and cancellation rights." }
    ]}
    resources={[
      { title: "U.S. Department of Energy solar consumer guidance", description: "Review questions about solar system ownership, contracts and home purchase considerations.", url: "https://www.energy.gov/cmei/systems/consumers-guide-buying-house-solar-panels" },
      { title: "U.S. Department of Energy", description: "Explore official information about residential solar and energy efficiency.", url: "https://www.energy.gov/" }
    ]}
    disclaimer="Alpha Nation does not guarantee utility savings, tax benefits, installation eligibility or system performance. Confirm all offers and contract terms with the actual installer or service provider."
  />;
}
