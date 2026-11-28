import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "About Alpha Nation | Insurance Information for U.S. Consumers",
  description:
    "Learn what the Alpha Nation website provides, how insurance inquiries are handled and what to verify before speaking with an insurance professional.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="ABOUT ALPHA NATION"
        title="Clear information before you make an insurance decision."
        description="Alpha Nation provides general insurance education and a way for U.S. consumers to request follow-up about coverage topics they are exploring."
      />
      <section className="section">
        <div className="wrap legal-copy">
          <h2>What this website does</h2>
          <p>
            This website publishes general information about life insurance,
            final expense, term life, whole life and homeowners insurance. It
            also allows visitors to submit an inquiry and request a response
            about a coverage topic or a question.
          </p>
          <p>
            Information on this website is educational. It is not an individual
            assessment of your insurance needs, a quote, an offer of insurance,
            or a recommendation that a particular policy is suitable for you.
          </p>

          <h2>What this website does not do</h2>
          <p>
            Alpha Nation is not an insurance company and does not issue policies,
            decide applications, set premiums, underwrite risks or pay claims.
            Only the issuing insurer can approve and issue a policy, determine
            its terms and decide claims under the contract.
          </p>
          <p>
            Submitting an inquiry does not create an insurance application,
            appointment, policy or active coverage. Coverage should not be
            assumed until the insurer confirms that the policy has been issued
            and is in force.
          </p>

          <h2>Licensed professionals and state availability</h2>
          <p>
            Insurance products and advice must be handled by professionals who
            hold the required license and authority for the relevant state and
            product. Licensing, insurer appointments, product availability,
            eligibility, underwriting, rates and policy terms vary. These
            details must be confirmed for your individual situation before
            proceeding.
          </p>
          <p>
            Before discussing an application, ask for the professional’s full
            name, state license information, the agency they represent and the
            insurer issuing the policy. You can contact your{" "}
            <a href="https://content.naic.org/state-insurance-departments" target="_blank" rel="noopener noreferrer">
              state insurance department
            </a>{" "}
            to find official state-level consumer information and assistance.
          </p>

          <h2>How an inquiry works</h2>
          <p>
            If you submit a form, Alpha Nation receives the information you
            provide to respond to that specific request. Where needed and
            permitted by law, information may be routed to a licensed
            professional or agency for follow-up. A form submission does not
            guarantee that a particular professional, insurer or product will
            be available.
          </p>
          <p>
            Read <Link href="/how-it-works">how the inquiry process works</Link>,
            review our <Link href="/privacy">Privacy Policy</Link> and{" "}
            <Link href="/terms">Terms of Use</Link>, or{" "}
            <Link href="/contact">contact Alpha Nation</Link> with a question.
          </p>

          <h2>Information and privacy</h2>
          <p>
            Public inquiry forms request basic contact and inquiry details.
            Do not submit Social Security numbers, payment card or bank details,
            medical records or other sensitive personal information through
            these forms. See the <Link href="/privacy">Privacy Policy</Link> for
            information about collection, use, sharing, retention and privacy
            requests.
          </p>
        </div>
      </section>
      <section className="product-cta">
        <div className="wrap">
          <div>
            <p className="eyebrow">EXPLORE YOUR OPTIONS</p>
            <h2>Start with the information you need.</h2>
            <p>Review our consumer guides or submit a question for follow-up.</p>
          </div>
          <Link className="button button-light" href="/contact">
            Contact Alpha Nation <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </>
  );
}
