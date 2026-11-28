import type {Metadata} from "next";
import Link from "next/link";
import {PageHero} from "@/components/SiteShell";

export const metadata:Metadata={
  title:"Life, Burial & Home Insurance FAQs in the U.S. | Alpha Nation",
  description:"Find answers to common U.S. questions about life insurance costs, term and whole life, final expense waiting periods, homeowners coverage, deductibles, claims and applications.",
  alternates:{canonical:"/faq"}
};

const groups=[
  {title:"Life insurance basics",items:[
    ["What is life insurance?","Life insurance is a contract under which an insurer pays a death benefit to named beneficiaries if the insured dies while the policy is in force and the contract conditions are met."],
    ["How much coverage should I consider?","Estimate income replacement, mortgage and other debts, education costs and final expenses. Subtract savings, investments and existing life insurance. Review the result against your budget and family circumstances."],
    ["What is the difference between term and whole life?","Term life provides coverage for a selected period. Whole life is designed as permanent coverage and often includes cash value. Premiums, guarantees and flexibility differ."],
    ["How much does life insurance cost?","There is no universal price. Premiums depend on details such as age, health, tobacco use, coverage amount, policy type, term length, state and the insurer's underwriting rules. Compare offers with the same assumptions and review the guaranteed premium schedule."],
    ["Do I need a medical exam?","A traditional medical exam is not required for every product. Insurers may review application answers and other information sources as permitted by law and the insurer’s procedures. Some applications require an exam, medical records or additional information. Requirements vary by insurer and product."],
    ["Can I have more than one life insurance policy?","Some people have multiple policies, for example individual coverage alongside workplace coverage. Whether additional coverage is suitable depends on your needs, budget, existing insurance and each insurer's application requirements."],
    ["Is life insurance through work enough?","Workplace coverage can be useful, but check the benefit amount, who pays the premium, and whether coverage can continue if you change or leave jobs. It might not replace coverage you own individually."]
  ]},
  {title:"Final expense and burial insurance",items:[
    ["What is final expense insurance?","Final expense insurance is generally a smaller life insurance policy intended to help beneficiaries manage funeral costs and other end-of-life expenses. The policy benefit is generally paid to the named beneficiary, subject to the contract."],
    ["Is burial insurance different from final expense insurance?","The terms are often used interchangeably. The actual policy type, benefit amount, eligibility rules and contract provisions matter more than the marketing label."],
    ["Does burial insurance have a waiting period?","Some policies provide a full death benefit from the start, while others have graded or limited benefits during an initial period. The rules depend on the specific policy, so review the contract before applying."],
    ["How much does burial insurance cost?","There is no single price for everyone. Premiums depend on factors such as age, health or underwriting category, coverage amount, policy type, state and insurer. Compare quotes using the same applicant details and benefit amount."],
    ["Can the insurance benefit only be used for funeral expenses?","Life insurance proceeds are generally paid to the named beneficiary, who decides how to use the money, subject to applicable law and the policy. The benefit is not necessarily restricted to funeral bills."],
    ["Can someone with health conditions apply for final expense insurance?","Some products consider applicants with different health histories, but eligibility, rates, benefit limits and waiting-period provisions vary. Answer application questions accurately and review the specific insurer's terms."],
    ["Who receives a final expense policy's benefit?","The insurer generally pays the death benefit to the beneficiary or beneficiaries named under the policy, subject to its terms and claim requirements. Keep beneficiary information current with the issuing insurer."]
  ]},
  {title:"Applying and choosing coverage",items:[
    ["Does an online request mean I am approved?","No. A website inquiry is only a request for follow-up. Approval, final pricing and coverage are determined by the insurer through its application and underwriting process."],
    ["What information might an insurer ask for?","Depending on the product, an insurer might ask about identity, age, address, health history, lifestyle, finances or the property being insured. Provide requested information through the insurer's authorized application process and answer accurately."],
    ["Can I keep my existing policy while shopping?","Yes. Keep your existing coverage while you shop. Do not cancel or replace it until the new policy is approved, issued and active, and you understand the consequences of replacement."],
    ["Are all products available in every state?","No. State approvals, carrier appointments, product rules and agent licensing vary. Availability must be confirmed for your state."],
    ["What should I compare before choosing a policy?","Compare the premium, benefit amount, coverage period, exclusions, waiting periods, riders, renewability, conversion rights, cash-value terms and the insurer's policy documents. Make sure the premium fits your budget."],
    ["What is underwriting?","Underwriting is the insurer's process for assessing an application and deciding whether to offer coverage and on what terms. The information reviewed and the process vary by insurance type and insurer."]
  ]},
  {title:"Homeowners insurance",items:[
    ["What does homeowners insurance typically cover?","Many policies include coverage for the dwelling, other structures, personal belongings, personal liability and additional living expenses after certain covered losses. Exact protection depends on the policy form, limits, exclusions and endorsements."],
    ["Does homeowners insurance cover flooding?","Many standard homeowners policies exclude flood damage. Separate flood insurance might be available through the National Flood Insurance Program or private insurers, subject to eligibility and policy terms."],
    ["How much homeowners insurance do I need?","A useful starting point is the estimated cost to rebuild the home, not its sale price or land value. Also review belongings, liability exposure, deductibles and any lender requirements with a properly licensed insurance professional."],
    ["Is homeowners insurance required?","There is no single nationwide rule requiring every homeowner to carry a homeowners policy. A mortgage lender commonly requires insurance as a condition of the loan. Requirements and available products vary."],
    ["What is a homeowners insurance deductible?","A deductible is the amount you are responsible for under the policy before the insurer pays a covered claim, subject to policy terms and limits. Some policies have separate deductibles for certain types of loss, such as wind or hurricanes."],
    ["Does homeowners insurance cover normal wear and tear?","Homeowners policies generally are designed for covered sudden or accidental losses, not routine maintenance or gradual deterioration. The exact exclusions and any resulting-damage provisions depend on the policy."],
    ["Does homeowners insurance cover a home-based business?","Coverage for business property, liability or business activity at home is often limited under a standard homeowners policy. Ask the insurer or a properly licensed professional whether an endorsement or separate business policy is needed."],
    ["Do I need homeowners insurance if my house is paid off?","A paid-off home does not remove the financial risks of property damage or liability. Whether to carry coverage depends on your circumstances, risk tolerance and available options; review potential repair or rebuilding costs before deciding."]
  ]},
  {title:"After a policy is issued",items:[
    ["How do I change a beneficiary?","Contact the issuing insurance carrier and follow its beneficiary-change process. The insurer's records and policy rules govern the change."],
    ["How do beneficiaries make a claim?","Beneficiaries generally contact the issuing insurer, complete its claim forms and provide required documentation, such as a certified death certificate. The carrier reviews the claim under the policy."],
    ["What if I miss a premium payment?","Grace periods and lapse rules are stated in the policy and vary by product and state. Contact the insurer promptly if a payment is missed."],
    ["How do I update my address or payment details?","Contact the issuing insurer and use its approved account or customer-service process. Keeping contact and payment information current helps you receive important policy notices."],
    ["Who can answer questions about an existing policy?","The issuing insurer is the authoritative source for policy status, billing, beneficiary records and claims. Alpha Nation can help direct your inquiry where appropriate."]
  ]}
];

export default function Page(){
  return <>
    <PageHero eyebrow="HELP & EDUCATION" title="Insurance questions, answered clearly." description="Find straightforward answers about life, final expense, burial and homeowners insurance before comparing coverage or speaking with a licensed professional."/>
    <section className="section">
      <div className="wrap faq-page">
        {groups.map(group=><section key={group.title}>
          <h2>{group.title}</h2>
          {group.items.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}
        </section>)}
        <section>
          <h2>Explore insurance guides</h2>
          <ul>
            <li><Link href="/life-insurance">Life insurance basics</Link></li>
            <li><Link href="/family-life-insurance-needs">How much life insurance might a family need?</Link></li>
            <li><Link href="/final-expense">Final expense insurance</Link></li>
            <li><Link href="/burial-insurance-cost">Burial insurance cost guide</Link></li>
            <li><Link href="/term-life">Term life insurance</Link></li>
            <li><Link href="/whole-life">Whole life insurance</Link></li>
            <li><Link href="/home-insurance">Homeowners insurance</Link></li>
            <li><Link href="/homeowners-insurance-guide">Homeowners coverage guide</Link></li>
          </ul>
        </section>
        <div className="faq-contact">
          <h2>Still have a question?</h2>
          <p>Send your question and our team will help direct you to the right next step.</p>
          <Link className="button" href="/contact">Contact Alpha Nation</Link>
        </div>
      </div>
    </section>
  </>;
}
