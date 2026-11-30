import type { Metadata } from "next";
import ServiceLanding from "@/components/ServiceLanding";

export const metadata: Metadata = {
  title: "Debt Settlement Information and Consumer Questions | Alpha Nation",
  description: "Learn how debt settlement works, what fees and risks to review, and what alternatives may be available before contacting a provider.",
  alternates: { canonical: "/debt-settlement" },
};

export default function Page() {
  return <ServiceLanding
    eyebrow="DEBT SETTLEMENT"
    title="Understand the risks and terms before considering debt settlement."
    description="Explore general information about debt settlement, consumer risks, fees and alternatives."
    introTitle="Debt settlement is not the same as debt management or debt consolidation."
    intro="Debt settlement generally involves an attempt to negotiate with creditors to accept less than the full amount owed. Creditors do not have to agree. Some programs ask consumers to stop making payments while funds are saved for settlements, which can lead to late fees, interest, collection activity, lawsuits and credit damage. The details and legal requirements depend on the provider, debt type and state."
    considerations={[
      "Compare debt settlement with direct creditor negotiations, nonprofit credit counseling and other options.",
      "Ask for all fees, program length, terms and possible outcomes in writing.",
      "Understand that creditors are not required to settle and some debts may remain unresolved.",
      "Ask about late fees, interest, collection activity, lawsuits and possible credit-report impact.",
      "Understand whether forgiven debt could have tax consequences and ask a tax professional about your situation.",
      "Verify a provider's state requirements, registration or licensing where applicable."
    ]}
    faq={[
      { q: "Does debt settlement guarantee that my debt will be reduced?", a: "No. Creditors are not required to negotiate or accept a settlement. Be cautious of companies that guarantee a result or promise fast debt elimination." },
      { q: "Can debt settlement affect my credit?", a: "It can. Programs that involve missed payments or settling for less than the full balance can negatively affect credit reports and scores." },
      { q: "Can creditors still contact or sue me?", a: "Collection activity may continue, and a creditor may file a lawsuit while a consumer is waiting for a settlement. Review the risks and consider qualified legal advice if you are sued." },
      { q: "Can a debt settlement company charge fees before it settles a debt?", a: "The FTC explains that covered debt-relief providers generally cannot collect fees before they have settled a debt or changed the debt terms under the applicable rules. Review the FTC guidance and the provider's written terms." }
    ]}
    resources={[
      { title: "FTC: How to get out of debt", description: "Review debt settlement risks, fee requirements and alternatives from the Federal Trade Commission.", url: "https://consumer.ftc.gov/articles/how-get-out-debt" },
      { title: "FTC: Avoid debt relief scams", description: "Learn warning signs including upfront-fee demands and guaranteed results.", url: "https://consumer.ftc.gov/consumer-alerts/2026/03/looking-debt-relief-heres-how-avoid-scam" },
      { title: "Consumer.gov", description: "Explore federal consumer information about dealing with debt and financial decisions.", url: "https://consumer.gov/" }
    ]}
    disclaimer="This page is general education, not financial, tax or legal advice. Alpha Nation does not promise that a creditor will settle a debt, that a consumer will save money, or that a credit score will improve. Review current terms with a qualified professional."
  />;
}
