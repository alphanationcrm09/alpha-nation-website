import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/SiteShell";
import InquiryForm from "@/components/InquiryForm";

export const metadata: Metadata = {
  title: "Contact Alpha Nation | U.S. Insurance Information Requests",
  description:
    "Contact Alpha Nation with questions about life, final expense or home insurance information. Submit a U.S. inquiry and request a follow-up about options in your state.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="CONTACT ALPHA NATION"
        title="Have a question about insurance?"
        description="Send us a message about the coverage you are exploring. Share a few basic details and request a follow-up about information relevant to your state."
      />
      <section className="section">
        <div className="wrap">
          <div className="content-narrow">
            <div className="section-heading">
              <p className="eyebrow">SEND AN INQUIRY</p>
              <h2>Tell us what you would like to know</h2>
              <p>
                Choose a topic and include your question. A phone number is
                required so our team can respond; an email address, state and
                ZIP code help provide context.
              </p>
            </div>
            <InquiryForm />
            <div className="section-heading">
              <h2>What happens after you contact us?</h2>
              <p>
                We receive your inquiry and use the contact details you provide
                to follow up about that request. If you are exploring an
                insurance product, a properly licensed professional must
                confirm what is available and what they are authorized to
                discuss in your state.
              </p>
              <p>
                Learn more about <Link href="/how-it-works">how the process works</Link>,
                or review our <Link href="/faq">frequently asked questions</Link>.
              </p>
            </div>
            <p className="quote-legal">
              Do not include Social Security numbers, payment card details,
              medical records or other sensitive personal information in this
              form. Sending an inquiry does not create an insurance application,
              quote, appointment or binding coverage. Licensing, carrier
              appointments, product availability, eligibility, terms and
              pricing vary by state and insurer.
            </p>
            <p>
              For privacy information, read our <Link href="/privacy">Privacy Policy</Link>.
              For a specific coverage request, you can also use our{" "}
              <Link href="/quote">coverage inquiry form</Link>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
