import Link from "next/link";
import QuoteJourney from "@/components/QuoteJourney";
import FinancialNeedsCalculator from "@/components/FinancialNeedsCalculator";

const solutions = [
  { title: "Life Insurance", text: "Understand the main types of life insurance and what to consider before choosing a policy.", href: "/life-insurance", number: "01" },
  { title: "Final Expense", text: "Learn how final expense coverage works and what beneficiaries should know.", href: "/final-expense", number: "02" },
  { title: "Term Life", text: "Explore coverage for a set period, often while raising a family or paying down a mortgage.", href: "/term-life", number: "03" },
  { title: "Whole Life", text: "Learn about lifelong coverage, premiums, cash value and the details to review.", href: "/whole-life", number: "04" },
  { title: "Home Insurance", text: "Understand homeowners coverage for your property, belongings and personal liability.", href: "/home-insurance", number: "05" },
  { title: "Medicare", text: "Understand Medicare coverage paths and what to compare before choosing a plan.", href: "/medicare", number: "06" },
  { title: "ACA Health Insurance", text: "Review Marketplace coverage, enrollment timing and plan details.", href: "/aca-health-insurance", number: "07" },
  { title: "Auto Insurance", text: "Understand liability, collision, comprehensive coverage and deductibles.", href: "/auto-insurance", number: "08" },
];

const planningTools = [
  ["How it works", "See what happens when you ask about coverage and decide whether to apply.", "/how-it-works"],
  ["Beneficiary support", "Find guidance on contacting the issuing carrier and preparing for next steps.", "/beneficiary-services"],
  ["Insurance FAQs", "Get straightforward answers to common questions about coverage and applications.", "/faq"],
  ["Burial insurance costs", "Understand the factors that influence final expense and burial insurance premiums.", "/burial-insurance-cost"],
  ["Term vs. whole life", "Compare coverage duration, premiums, cash value and policy features.", "/term-vs-whole-life"],
  ["Homeowners insurance guide", "Review coverage limits, deductibles, exclusions and replacement cost.", "/homeowners-insurance-guide"],
  ["Final expense questions checklist", "Review policy terms and questions to ask before comparing final expense coverage.", "/insurance-guides/final-expense-insurance-questions"],
  ["Medicare review questions", "Use a practical checklist to compare Medicare information and verify written details.", "/insurance-guides/questions-to-ask-when-reviewing-medicare"],
  ["ACA review questions", "Review ACA plan information, compare written terms and confirm important details.", "/insurance-guides/questions-to-ask-when-reviewing-aca-health-insurance"],
];

export default function PublicHome() {
  return (
    <>
      <section className="an-hero an-hero-reference">
        <div className="wrap an-hero-grid">
          <div className="an-hero-copy">
            <p className="eyebrow">INSURANCE INFORMATION FOR U.S. INDIVIDUALS & FAMILIES</p>
            <h1>Life Insurance and <em>Final Expense Coverage Guidance</em></h1>
            <p className="an-hero-lead">Explore life, term, whole life and final expense coverage in the United States. Get clear information and request guidance about options available in your state. Availability and eligibility vary by state.</p>
            <div className="an-hero-points">
              <span><b aria-hidden="true">✓</b> Clear Information</span>
              <span><b aria-hidden="true">↗</b> State-Specific Options</span>
              <span><b aria-hidden="true">✦</b> Professional Guidance</span>
            </div>
          </div>
          <div className="an-hero-visual an-hero-quote-visual">
            <div className="an-hero-form-heading"><h2>Request Coverage Guidance</h2><p>Tell us what you’re looking for and we’ll help identify the next step.</p></div>
            <QuoteJourney />
          </div>
        </div>
      </section>

      <section className="section an-calculator-section" id="financial-needs">
        <div className="wrap">
          <div className="an-calculator-intro">
            <p className="eyebrow">FREE COVERAGE PLANNING TOOL</p>
            <h2>Understand the coverage your family might need.</h2>
            <p>Enter the expenses your family might need to cover, then subtract savings and insurance already in place. You can change the numbers at any time and see the estimate update.</p>
            <p className="an-calculator-helper">You don’t need to enter personal details. Use the calculator as a starting point for a conversation, not as a recommendation to buy a particular amount.</p>
          </div>
          <FinancialNeedsCalculator />
        </div>
      </section>

      <section className="section an-tools-section" id="planning">
        <div className="wrap">
          <div className="section-heading an-heading-row">
            <div><p className="eyebrow">HERE TO HELP YOU GET ORIENTED</p><h2>Take the next step at your own pace.</h2></div>
            <p className="lead">Read through the basics, see how the process works or find help with an existing policy. Start wherever it makes sense for you.</p>
          </div>
          <div className="an-tool-grid">
            {planningTools.map(([title, text, href], index) => <article className="an-tool-card" key={title}>
              <span className="an-tool-index">{String(index + 1).padStart(2, "0")}</span><h3>{title}</h3><p>{text}</p><Link href={href}>Read more <span aria-hidden="true">↗</span></Link>
            </article>)}
          </div>
        </div>
      </section>

      <section className="section an-solutions-section" id="insurance">
        <div className="wrap">
          <div className="section-heading"><p className="eyebrow">COVERAGE OPTIONS</p><h2>Different needs call for different kinds of coverage.</h2><p className="lead">Get familiar with the basics. A licensed professional can help confirm which options are available in your state and fit your circumstances.</p></div>
          <div className="an-solution-grid">
            {solutions.map((item) => <article className="an-solution-card" key={item.title}><span>{item.number}</span><h3>{item.title}</h3><p>{item.text}</p><Link href={item.href}>Learn about this coverage <span aria-hidden="true">↗</span></Link></article>)}
          </div>
        </div>
      </section>

      <section className="section an-beneficiary-section" id="beneficiary-services">
        <div className="wrap an-beneficiary-grid">
          <div className="an-beneficiary-photo" role="img" aria-label="An adult daughter talking with an older parent" />
          <div>
            <p className="eyebrow">FOR POLICYHOLDERS & BENEFICIARIES</p>
            <h2>When you have a policy question, start here.</h2>
            <p>For a claim, beneficiary update or question about an existing policy, the issuing insurer is the authoritative source. This website can help you identify the appropriate next step, but it does not administer policies or decide claims.</p>
            <Link className="button" href="/beneficiary-services">Find beneficiary support</Link>
            <p className="an-small-note">Claims decisions and benefit payments are determined by the issuing insurance carrier under the policy terms.</p>
          </div>
        </div>
      </section>

      <section className="section an-about-section" id="about">
        <div className="wrap an-about-grid">
          <div><p className="eyebrow">ABOUT ALPHA NATION</p><h2>Clear insurance information. Real guidance when you need it.</h2></div>
          <div><p>This website provides general insurance education and a way for individuals and families to request follow-up about coverage topics they are exploring.</p><p>Any insurance discussion or transaction must be handled by a professional properly licensed and authorized for the relevant state and product. Licensing, appointments, availability, eligibility and policy terms must be verified before proceeding.</p><Link className="an-inline-link" href="/about">Learn more about Alpha Nation <span aria-hidden="true">↗</span></Link></div>
        </div>
      </section>

      <section className="section an-process-section" id="how-it-works">
        <div className="wrap">
          <div className="section-heading"><p className="eyebrow">WHAT HAPPENS NEXT</p><h2>A simple process, with room for your questions.</h2></div>
          <div className="an-process-grid">
            <article><b>01</b><h3>Tell us what you’re looking for</h3><p>Share a few basics, such as your state and the kind of coverage you have in mind.</p></article>
            <article><b>02</b><h3>Talk through the options</h3><p>A properly licensed professional can explain relevant options and answer your questions.</p></article>
            <article><b>03</b><h3>Decide whether to continue</h3><p>If you choose to apply, the insurer reviews the application and determines eligibility and final terms.</p></article>
          </div>
          <Link className="an-inline-link" href="/how-it-works">See how it works <span aria-hidden="true">↗</span></Link>
        </div>
      </section>

      <section className="section an-faq-teaser"><div className="wrap an-faq-teaser-inner"><div><p className="eyebrow">QUESTIONS ARE WELCOME</p><h2>It’s okay if you’re still figuring things out.</h2><p>Browse straightforward answers about coverage, applications, underwriting and what happens after you apply.</p></div><Link className="button" href="/faq">Read the FAQs <span aria-hidden="true">↗</span></Link></div></section>

      <section className="an-help-section" id="help">
        <div className="wrap an-help-inner"><div><p className="eyebrow">PREFER TO SPEAK WITH SOMEONE?</p><h2>Let’s talk about what you need.</h2><p>Request a free conversation with Alpha Nation. Tell us a little about your question and a team member will contact you to confirm the next step.</p></div><div className="an-hero-actions"><Link className="button button-light" href="/request-appointment">Request a Free Appointment</Link><Link className="an-text-button" href="/contact">Send us a message</Link></div></div>
      </section>
    </>
  );
}
