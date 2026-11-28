import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "How Insurance Guidance Works | Alpha Nation",
  description:
    "See how to request U.S. insurance information, what details to prepare, what happens after you submit an inquiry and what to review before applying.",
  alternates: { canonical: "/how-it-works" },
};

const steps = [
  {
    number: "01",
    title: "Choose the coverage you want to explore",
    description:
      "Start with life insurance, final expense, home insurance or another listed category. If you are unsure which type fits your needs, you can say so in your request for follow-up.",
  },
  {
    number: "02",
    title: "Share a few basic details",
    description:
      "The inquiry form asks for your state, age range, the type of protection you are considering and, where relevant, an estimated coverage amount. Contact details are requested so Alpha Nation can respond to this specific inquiry.",
  },
  {
    number: "03",
    title: "Alpha Nation follows up about your inquiry",
    description:
      "After a successful submission, your request is received for follow-up. A properly licensed professional must confirm which products and insurers they are authorized to discuss in your state. Submission does not guarantee that a particular product or professional will be available.",
  },
  {
    number: "04",
    title: "Review options and policy details",
    description:
      "Before deciding, ask about the premium, coverage amount, payment schedule, duration, exclusions, limitations, riders, renewals and any conditions that affect benefits. Compare the written details rather than relying on a headline price.",
  },
  {
    number: "05",
    title: "Apply directly through the insurer's process",
    description:
      "If you decide to move forward, the insurer's application and underwriting process determines whether coverage is offered and on what terms. Review the application carefully and answer questions accurately.",
  },
  {
    number: "06",
    title: "Confirm the policy is in force",
    description:
      "Do not assume you are covered simply because you submitted an inquiry or application. Check the insurer's issued documents, effective date, initial payment requirements and any other conditions before relying on the coverage.",
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <PageHero
        eyebrow="HOW IT WORKS"
        title="From your first question to an informed decision."
        description="Explore the process for requesting insurance information in the United States. An inquiry is a starting point for a conversation, not an application or a promise of coverage."
      />

      <section className="section">
        <div className="wrap">
          <div className="process-page-grid">
            {steps.map((step) => (
              <article key={step.number}>
                <b>{step.number}</b>
                <div>
                  <h2>{step.title}</h2>
                  <p>{step.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-heading">
            <p className="eyebrow">BEFORE YOU START</p>
            <h2>What to have ready</h2>
            <p>
              A few basic details help make the first conversation more useful.
              You do not need to decide on a policy before asking questions.
            </p>
          </div>
          <div className="process-page-grid">
            <article>
              <b>01</b>
              <div>
                <h2>Your state and age range</h2>
                <p>
                  Insurance availability and eligibility differ by state, age,
                  insurer and product.
                </p>
              </div>
            </article>
            <article>
              <b>02</b>
              <div>
                <h2>Your coverage goal</h2>
                <p>
                  Consider what you want the policy to help protect, such as
                  family income, a mortgage, final expenses or your home.
                </p>
              </div>
            </article>
            <article>
              <b>03</b>
              <div>
                <h2>A way to contact you</h2>
                <p>
                  Provide a phone number and, if you prefer, an email address
                  for a response about the request you submit.
                </p>
              </div>
            </article>
          </div>
          <p className="quote-legal">
            Do not submit Social Security numbers, payment card details,
            medical records or other sensitive personal information through
            the website inquiry form. If an insurer later needs additional
            information, use its authorized application process.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-heading">
            <p className="eyebrow">MAKE AN INFORMED CHOICE</p>
            <h2>Questions to ask before applying</h2>
          </div>
          <ul>
            <li>Which insurer issues the policy, and is the professional licensed for my state?</li>
            <li>What is the premium, how often is it due, and under what conditions could it change?</li>
            <li>What exclusions, waiting periods, limitations or contestability provisions apply?</li>
            <li>When would coverage begin, and what must happen before it is in force?</li>
            <li>What happens if a payment is missed or I want to change or cancel the policy?</li>
          </ul>
          <p>
            For more background, read our guides to{" "}
            <Link href="/life-insurance">life insurance</Link>,{" "}
            <Link href="/final-expense">final expense insurance</Link> and{" "}
            <Link href="/home-insurance">home insurance</Link>.
          </p>
        </div>
      </section>

      <section className="product-cta">
        <div className="wrap">
          <div>
            <p className="eyebrow">READY TO ASK A QUESTION?</p>
            <h2>Tell us what you want to explore.</h2>
            <p>
              Your inquiry requests follow-up only. It does not create an
              insurance application, quote, appointment or binding coverage.
            </p>
          </div>
          <Link className="button button-light" href="/quote">
            Request information <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </>
  );
}
