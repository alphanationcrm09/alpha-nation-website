import type { Metadata } from "next";
import ProductLanding from "@/components/ProductLanding";

export const metadata: Metadata = {
  title: "Mortgage Protection Life Insurance Guide | Alpha Nation",
  description: "Understand mortgage protection life insurance, beneficiary choices, policy terms and how it differs from private mortgage insurance.",
  alternates: { canonical: "/mortgage-protection" },
};

export default function Page() {
  return <ProductLanding
    eyebrow="MORTGAGE PROTECTION"
    title="Plan for the mortgage if your income is no longer there."
    description="Learn how life insurance may help the people you choose manage a mortgage and other household expenses after your death."
    introTitle="Understand what mortgage protection means before comparing options."
    intro="Mortgage protection is a broad term used for different products. Some offers are individual life insurance policies intended to provide a death benefit to a named beneficiary. Other products may be creditor or lender-related coverage with different terms. Read the policy and understand who receives the benefit, what event triggers payment and how long protection lasts."
    benefits={[
      "Compare the remaining mortgage balance with the amount of life insurance already in place.",
      "Consider how long your household would need help with mortgage payments and other expenses.",
      "Check whether the policy benefit is paid to your named beneficiary or directly to a lender.",
      "Compare the policy term with the remaining mortgage term and your other financial responsibilities.",
      "Review existing employer, individual and mortgage-related coverage before deciding whether more is needed."
    ]}
    considerations={[
      "Mortgage protection life insurance is not the same as private mortgage insurance (PMI), which generally protects the lender rather than providing a life insurance benefit to your family.",
      "An individual life policy's death benefit is generally paid according to its beneficiary designation and contract, not automatically applied to a mortgage.",
      "Premiums, eligibility, exclusions, underwriting and policy duration vary by insurer and product.",
      "A quote or request for information is not an offer, approval or guarantee of coverage.",
      "Review the complete policy contract and discuss alternatives with a properly licensed professional."
    ]}
    faq={[
      { q: "Is mortgage protection the same as PMI?", a: "No. Private mortgage insurance is generally designed to protect a mortgage lender if a borrower defaults. Life insurance intended to help a household manage a mortgage is a different product with different beneficiaries and contract terms." },
      { q: "Does mortgage protection life insurance pay the lender directly?", a: "It depends on the product and beneficiary arrangement. With an individual life insurance policy, the death benefit is generally paid to the named beneficiary, who decides how to use it, subject to the contract." },
      { q: "Can I use an existing life insurance policy?", a: "An existing policy may already provide a benefit that your household could use toward mortgage expenses. Review its current death benefit, beneficiaries, term, exclusions and whether it remains in force." },
      { q: "How much coverage should I consider?", a: "Consider the mortgage balance, other debts, income replacement, household expenses, savings and existing coverage. There is no single amount that fits every household." },
      { q: "Will every applicant qualify?", a: "No. Eligibility and pricing depend on the insurer, product, age, health information, coverage amount and underwriting requirements." }
    ]}
    resources={[{ title: "NAIC Life Insurance Buyer’s Guide", description: "Review independent information about life insurance policy types, beneficiaries and questions to ask before buying.", url: "https://content.naic.org/sites/default/files/publication-lig-lp-consumer-life.pdf" }]}
    resourceHeading="Independent life insurance information"
    resourceIntro="Use this consumer guide to understand policy terms and compare questions before discussing a product with a licensed professional."
  />;
}
