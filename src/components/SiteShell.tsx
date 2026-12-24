import Link from "next/link";
import { AlphaLogo } from "@/components/AlphaLogo";
import { SiteHeader } from "@/components/SiteHeaderClient";

export function Header() { return <SiteHeader />; }

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div><Link href="/" className="logo-link"><AlphaLogo /></Link><p>Clear consumer information and request-based connections to participating professionals and service providers.</p></div>
        <div><b>Services & guides</b><Link href="/services">All services</Link><Link href="/life-insurance">Life insurance</Link><Link href="/family-life-insurance-needs">Family life insurance needs guide</Link><Link href="/term-life">Term life</Link><Link href="/whole-life">Whole life</Link><Link href="/term-vs-whole-life">Term vs. whole life guide</Link><Link href="/final-expense">Final expense</Link><Link href="/mortgage-protection">Mortgage protection</Link><Link href="/home-insurance">Home insurance</Link><Link href="/homeowners-insurance-guide">Homeowners insurance guide</Link><Link href="/auto-insurance">Auto insurance</Link><Link href="/aca-health-insurance">ACA health insurance</Link><Link href="/medicare">Medicare</Link><Link href="/solar">Solar</Link><Link href="/debt-settlement">Debt settlement</Link><Link href="/burial-insurance-cost">Burial insurance cost guide</Link><Link href="/insurance-guides/final-expense-insurance-questions">Final expense questions checklist</Link><Link href="/insurance-guides/questions-to-ask-when-reviewing-medicare">Medicare review questions</Link><Link href="/insurance-guides/questions-to-ask-when-reviewing-aca-health-insurance">ACA review questions</Link><Link href="/carriers">Carrier information</Link></div>
        <div><b>Resources & Support</b><Link href="/about">About Alpha Nation</Link><Link href="/calculator">Coverage calculator</Link><Link href="/how-it-works">How it works</Link><Link href="/beneficiary-services">Beneficiary services</Link><Link href="/faq">Frequently asked questions</Link><Link href="/contact">Contact Alpha Nation</Link><Link href="/request-appointment">Book a Call</Link><Link href="/customer/login">Customer login</Link><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link><a href="mailto:aalphanation@gmail.com">aalphanation@gmail.com</a></div>
      </div>
      <div className="wrap legal-note">
        <p><b>Licensing and availability:</b> Insurance products are discussed or placed only through appropriately licensed professionals and only where permitted by applicable law. Licensing, carrier appointments, product availability, eligibility, terms and pricing vary by state and insurer and are confirmed before an application proceeds. A carrier listing is informational and does not establish an active appointment or product availability.</p>
        <p>Alpha Nation is not an insurer or government agency and does not issue policies or determine eligibility. Where available, and only when you select the separate optional referral permission, a request may be shared with a participating licensed professional, agency or service provider to respond to that specific request. Website information is general and educational. A request is not an application, quote, binder or guarantee of coverage. Only the insurer&apos;s issued policy and contract documents determine coverage.</p>
      </div>
    </footer>
  );
}

export function PageHero({ eyebrow, title, description }: { eyebrow?: string; title: string; description: string }) {
  return <section className="page-hero"><div className="wrap">{eyebrow && <p className="eyebrow">{eyebrow}</p>}<h1>{title}</h1><p className="lead">{description}</p></div></section>;
}