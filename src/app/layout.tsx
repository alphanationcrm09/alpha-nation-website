import type { Metadata } from "next";
import { SiteChrome, SiteFooter } from "@/components/SiteChrome";
import "./globals.css";
import "./brand.css";
import "./northwestern-refresh.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://alpha-ins.aalphanation.workers.dev";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "Alpha Nation",
      url: siteUrl,
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: "Alpha Nation",
      url: siteUrl,
      publisher: { "@id": `${siteUrl}/#organization` },
      inLanguage: "en-US",
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Insurance and Service Information | Alpha Nation", template: "%s" },
  description: "Explore life, final expense, home, auto, ACA, Medicare and other service information for U.S. consumers. Review educational resources and request a follow-up about options relevant to your area.",
  applicationName: "Alpha Nation",
  verification: {
    google: "VlZ0cURpkvsp8T12i2gTBLsuKxnGw4vmjxhLCVZ0gdA",
  },
  openGraph: {
    type: "website",
    siteName: "Alpha Nation",
    title: "Insurance and Service Information | Alpha Nation",
    description: "Explore life, final expense, home, auto, ACA, Medicare and other service information for U.S. consumers. Review educational resources and request a follow-up about options relevant to your area.",
    url: siteUrl,
  },
  twitter: {
    card: "summary_large_image",
    title: "Insurance and Service Information | Alpha Nation",
    description: "Explore life, final expense, home, auto, ACA, Medicare and other service information for U.S. consumers. Review educational resources and request a follow-up about options relevant to your area.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} /><SiteChrome /><main>{children}</main><SiteFooter /></body></html>;
}
