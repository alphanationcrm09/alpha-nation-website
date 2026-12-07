import type { MetadataRoute } from "next";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://alpha-ins.aalphanation.workers.dev").replace(/\/$/, "");

export default function sitemap(): MetadataRoute.Sitemap {
  // Keep this list aligned with the published production routes and their
  // canonical trailing-slash URLs. Do not add unpublished campaigns here.
  const pages = [
    { path: "/", priority: 1 },
    { path: "/life-insurance/", priority: 0.8 },
    { path: "/final-expense/", priority: 0.8 },
    { path: "/insurance-guides/final-expense-insurance-questions/", priority: 0.85 },
    { path: "/burial-insurance-cost/", priority: 0.75 },
    { path: "/term-life/", priority: 0.8 },
    { path: "/whole-life/", priority: 0.8 },
    { path: "/term-vs-whole-life/", priority: 0.75 },
    { path: "/family-life-insurance-needs/", priority: 0.75 },
    { path: "/mortgage-protection/", priority: 0.8 },
    { path: "/auto-insurance/", priority: 0.8 },
    { path: "/aca-health-insurance/", priority: 0.8 },
    { path: "/medicare/", priority: 0.8 },
    { path: "/home-insurance/", priority: 0.8 },
    { path: "/homeowners-insurance-guide/", priority: 0.75 },
    { path: "/quote/", priority: 0.9 },
    { path: "/request-appointment/", priority: 0.85 },
    { path: "/services/", priority: 0.9 },
    { path: "/how-it-works/", priority: 0.7 },
    { path: "/faq/", priority: 0.7 },
    { path: "/carriers/", priority: 0.6 },
    { path: "/about/", priority: 0.6 },
    { path: "/contact/", priority: 0.6 },
    { path: "/agents/", priority: 0.55 },
    { path: "/beneficiary-services/", priority: 0.65 },
    { path: "/calculator/", priority: 0.7 },
    { path: "/pricing/", priority: 0.65 },
    { path: "/privacy/", priority: 0.3 },
    { path: "/terms/", priority: 0.3 },
    { path: "/insurance-guides/questions-to-ask-when-reviewing-medicare/", priority: 0.75 },
    { path: "/insurance-guides/questions-to-ask-when-reviewing-aca-health-insurance/", priority: 0.75 },
  ];

  return pages.map(({ path, priority }) => ({
    url: `${SITE_URL}${path}`,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority,
  }));
}
