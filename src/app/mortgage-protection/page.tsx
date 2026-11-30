import type { Metadata } from "next";
import ProductLanding from "@/components/ProductLanding";

export const metadata: Metadata = {
  title: "Mortgage Protection Life Insurance Guide | Alpha Nation",
  description: "Understand life insurance options that families sometimes consider when planning for mortgage payments and household financial responsibilities.",
  alternates: { canonical: "/mortgage-protection" },
};

export default function Page() {
  return <ProductLanding
    eyebrow="MORTGAGE PROTECTION"
    title="Understand life insurance options considered alongside a mortgage."
    description="Learn how some families use life insurance as part of a plan for mortgage-related financial responsibilities."
    introTitle="A mortgage is one part of a family's financial picture."
    intro="Mortgage protection is a term commonly used for life insurance coverage intended to help loved ones manage mortgage payments if the insured person dies. It is not the same as private mortgage insurance or a lender's mortgage insurance requirement. The policy owner, beneficiary, death benefit, term, exclusions and premium structure are determined by the actual contract."
    benefits={[
      "Review the remaining mortgage balance and the years left on the loan.",
      "Consider whether a beneficiary should receive a life insurance benefit that could be used toward housing costs.",
      "Compare a policy's term and death benefit with other household responsibilities.",
      "Review whether the benefit is level or changes over time under the policy.",
      "Consider existing life insurance and workplace coverage before deciding whether more protection is needed."
    ]}
    considerations={[
      "A life insurance benefit is paid according to the policy and named beneficiary; it is not automatically sent to the mortgage lender unless the contract and beneficiary arrangements provide for that.",
      "Mortgage protection marketing can refer to different product structures. Read the actual policy rather than relying on the label.",
      "Some products may have a decreasing benefit, while others may have a level death benefit. Availability and terms vary.",
      "Premiums, eligibility, underwriting and conversion provisions vary by carrier, state and product.",
      "Do not cancel existing coverage until replacement coverage is approved and active."
    ]}
    faq={[
      { q: "Is mortgage protection the same as private mortgage insurance?", a: "No. Private mortgage insurance is generally associated with a mortgage loan and protects the lender. Mortgage protection life insurance is a term people use for life coverage intended to help beneficiaries with mortgage-related costs. The actual contract determines how the death benefit is paid." },
      { q: "Does the policy automatically pay the lender?", a: "Not necessarily. Life insurance benefits are generally paid to the named beneficiary, subject to the policy. Review the beneficiary designation and policy terms." },
      { q: "Can ordinary term life insurance be used for mortgage planning?", a: "A beneficiary may choose to use a life insurance benefit toward housing costs, depending on the policy and their circumstances. A licensed professional can explain available products and their terms." },
      { q: "Does the coverage amount have to match the mortgage balance?", a: "There is no universal amount. Consider the mortgage, other debts, household income needs, existing coverage and what beneficiaries may need." }
    ]}
    resources={[
      { title: "NAIC Life Insurance Consumer Information", description: "Review information about term and permanent life insurance and questions to consider when comparing policies.", url: "https://content.naic.org/insurance-topics/life-insurance" },
      { title: "NAIC Life Insurance Buyer's Guide", description: "Read independent consumer guidance about comparing life insurance coverage and policy provisions.", url: "https://content.naic.org/sites/default/files/publication-lig-lp-consumer-life.pdf" },
      { title: "State insurance departments", description: "Find your state insurance department for local consumer resources and licensing information.", url: "https://content.naic.org/state-insurance-departments" }
    ]}
  />;
}
