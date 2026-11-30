import Link from "next/link";
import { PageHero } from "@/components/SiteShell";

type Resource = { title: string; description: string; url: string };
type Question = { q: string; a: string };
type ServiceLandingProps = {
  eyebrow: string;
  title: string;
  description: string;
  introTitle: string;
  intro: string;
  considerations: string[];
  faq: Question[];
  resources: Resource[];
  disclaimer: string;
};

export default function ServiceLanding({ eyebrow, title, description, introTitle, intro, considerations, faq, resources, disclaimer }: ServiceLandingProps) {
  return <>
    <PageHero eyebrow={eyebrow} title={title} description={description} />
    <section className="section product-intro"><div className="wrap product-intro-grid">
      <div><p className="eyebrow">UNDERSTAND THE SERVICE</p><h2>{introTitle}</h2></div>
      <div><p>{intro}</p><p className="an-small-note">{disclaimer}</p></div>
    </div></section>
    <section className="section product-detail-section"><div className="wrap product-detail-grid">
      <article><p className="eyebrow">IMPORTANT QUESTIONS</p><h2>Review the details before making a decision.</h2>
        <ul className="product-check-list">{considerations.map((item) => <li key={item}><span aria-hidden="true">✓</span>{item}</li>)}</ul>
      </article>
      <aside className="product-note"><p className="eyebrow">TAKE YOUR TIME</p><h3>Compare the agreement, costs and alternatives.</h3>
        <p>Ask for the complete terms in writing. Do not rely on verbal estimates, guaranteed savings or pressure to sign quickly.</p>
      </aside>
    </div></section>
    <section className="section product-faq-section"><div className="wrap">
      <div className="section-heading"><p className="eyebrow">COMMON QUESTIONS</p><h2>What to understand before requesting help.</h2></div>
      <div className="product-faq-list">{faq.map((item) => <details key={item.q}><summary>{item.q}</summary><p>{item.a}</p></details>)}</div>
    </div></section>
    <section className="section product-related-section"><div className="wrap">
      <div className="section-heading"><p className="eyebrow">INDEPENDENT CONSUMER RESOURCES</p><h2>Read independent guidance.</h2><p className="lead">These government and consumer resources are independent of Alpha Nation.</p></div>
      <div className="an-tool-grid">{resources.map((item) => <article className="an-tool-card" key={item.url}><h3>{item.title}</h3><p>{item.description}</p><a href={item.url} target="_blank" rel="noopener noreferrer">Read official guidance ↗</a></article>)}</div>
    </div></section>
    <section className="product-cta"><div className="wrap"><div><p className="eyebrow">TAKE THE NEXT STEP</p><h2>Start with an informed conversation.</h2><p>Send a specific inquiry. Any service, availability, contract or provider details must be confirmed before you make a decision.</p></div><Link className="button button-light" href="/contact">Ask about this service ↗</Link></div></section>
  </>;
}
