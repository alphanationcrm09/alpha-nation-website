import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "Agency Partnerships | Alpha Nation",
  description:
    "Explore Alpha Nation's insurance lead generation, Final Expense live-transfer and appointment-setting partnership services for U.S. agencies.",
  alternates: { canonical: "/partners" },
  openGraph: {
    title: "Agency Partnerships | Alpha Nation",
    description:
      "Learn about Alpha Nation's lead generation and call-transfer services for U.S. insurance agencies.",
    url: "/partners",
    type: "website",
  },
};

const services = [
  {
    number: "01",
    title: "Final Expense live transfers",
    body: "Consumer inquiries that meet the campaign's agreed screening criteria can be connected to the agency's licensed sales team in a live transfer.",
  },
  {
    number: "02",
    title: "Application-ready opportunities",
    body: "Pre-closed or application-stage opportunities can be discussed where the agency's workflow, licensing rules and compliance requirements permit. Licensed agency personnel remain responsible for insurance discussions and applications.",
  },
  {
    number: "03",
    title: "Lead generation",
    body: "Campaign-specific prospect generation built around the agency's target states, audience criteria, contact rules and daily capacity.",
  },
  {
    number: "04",
    title: "Appointment setting",
    body: "Scheduling support based on the agency's availability, appointment process and approved contact instructions.",
  },
];

const workflow = [
  ["Agree on the campaign", "Confirm product, states, consumer criteria, transfer hours, daily caps, exclusions and the exact event that qualifies for payment."],
  ["Set the handoff rules", "Document consent language, screening questions, transfer destination, call handling, recording requirements and rejected-call reasons."],
  ["Generate and connect", "Work to the agreed campaign criteria and route eligible consumer inquiries to the agency's designated licensed team."],
  ["Reconcile outcomes", "Review delivery records and agency dispositions against the agreed definitions, reporting window and payment schedule."],
];

export default function PartnersPage() {
  return (
    <>
      <PageHero
        eyebrow="ALPHA NATION · AGENCY PARTNERSHIPS"
        title="A focused acquisition partner for insurance agencies."
        description="Alpha Nation works with U.S. insurance agencies on Final Expense lead generation, live transfers and appointment-setting campaigns. Explore our services and partnership process below."
      />

      <section className="section">
        <div className="wrap">
          <div className="section-heading">
            <p className="eyebrow">WHO WE ARE</p>
            <h2>Built to support agency acquisition teams.</h2>
            <p className="lead">
              Alpha Nation is a Pakistan-based business process outsourcing
              operation serving U.S. agency partners. Our role is to support
              prospect acquisition and agreed handoffs. We are not an insurance
              carrier or agency, and we do not underwrite, issue or approve
              insurance policies.
            </p>
          </div>
          <div className="card-grid">
            <article className="info-card">
              <span className="card-index">OUR PRIORITY</span>
              <h3>Final Expense</h3>
              <p>
                Our primary partnership focus is Final Expense campaigns,
                including live-transfer opportunities and application-stage
                handoffs where the agency has approved the process.
              </p>
            </article>
            <article className="info-card">
              <span className="card-index">OUR ROLE</span>
              <h3>Acquisition support</h3>
              <p>
                We work to campaign instructions defined with the agency.
                Product explanations, recommendations, application completion,
                underwriting and policy decisions remain with appropriately
                licensed agency and carrier personnel.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="wrap">
          <div className="section-heading">
            <p className="eyebrow">SERVICES</p>
            <h2>Campaign formats we are interested in supporting.</h2>
            <p className="lead">
              Each campaign is scoped individually. Availability, volume,
              qualification rules and delivery terms are agreed before launch.
            </p>
          </div>
          <div className="card-grid">
            {services.map((service) => (
              <article className="info-card" key={service.number}>
                <span className="card-index">{service.number} / SERVICE</span>
                <h3>{service.title}</h3>
                <p>{service.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-heading">
            <p className="eyebrow">HOW WE WORK</p>
            <h2>Clear requirements before traffic starts.</h2>
          </div>
          <div className="steps-grid">
            {workflow.map(([title, body], index) => (
              <article key={title}>
                <b>STEP 0{index + 1}</b>
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="wrap">
          <div className="section-heading">
            <p className="eyebrow">PARTNERSHIP TERMS</p>
            <h2>Agree on the definition of a payable result.</h2>
            <p className="lead">
              We are interested in direct relationships with U.S. agencies and
              in CPA arrangements tied to an approved or issued policy, when
              that model is available and mutually agreed. A submitted
              application, a connected call and an approved or issued policy
              are different events. The contract should state exactly which
              event triggers payment, how cancellations and chargebacks are
              handled, how records are reconciled and when payment is due.
            </p>
          </div>
          <div className="notice-card">
            <b>Compliance and quality come first.</b>
            <p>
              Campaigns must define the states served, applicable licensing
              boundaries, consent and contact requirements, permitted scripts,
              screening criteria, transfer rules and data-handling expectations.
              Alpha Nation does not represent that it or its callers are
              licensed insurance producers. Licensed agency personnel handle
              insurance advice, recommendations and policy applications.
            </p>
          </div>
        </div>
      </section>

      <section className="closing-cta">
        <div className="wrap cta-row">
          <div>
            <p className="eyebrow">DISCUSS A CAMPAIGN</p>
            <h2>Are you accepting new acquisition partners?</h2>
            <p>
              Share your Final Expense requirements, target states, transfer
              criteria and preferred commercial model.
            </p>
          </div>
          <a
            className="button"
            href="mailto:aalphanation@gmail.com?subject=Agency%20Partnership%20Inquiry"
          >
            Contact Alpha Nation <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <p className="eyebrow">CONTACT</p>
          <h2>Alpha Nation</h2>
          <p>
            Email: <a href="mailto:aalphanation@gmail.com">aalphanation@gmail.com</a>
          </p>
          <p>
            Website: <Link href="/">alpha-ins.aalphanation.workers.dev</Link>
          </p>
          <p style={{ color: "#8799a8", fontSize: 12 }}>
            Partnership discussions are subject to written agreement,
            applicable law and each agency's compliance review. No lead volume,
            conversion rate, policy approval or earnings outcome is guaranteed.
          </p>
        </div>
      </section>
    </>
  );
}
