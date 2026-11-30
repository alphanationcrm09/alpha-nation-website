import type { Metadata } from "next";
import PublicHome from "@/components/PublicHome";

export const metadata: Metadata = {
  title: "Insurance and Service Information for U.S. Consumers | Alpha Nation",
  description: "Explore life, final expense, home, auto, ACA, Medicare, solar and debt settlement information. Request a follow-up about services available in your area.",
  keywords: ["Alpha Nation", "Final Expense Insurance", "Life Insurance", "Home Insurance", "Auto Insurance", "ACA Health Insurance", "Medicare", "Solar", "Debt Settlement"],
  alternates: { canonical: "/" },
  openGraph: {
    title: "Insurance and Service Information | Alpha Nation",
    description: "Explore insurance coverage, Solar and Debt Settlement information for U.S. consumers. Availability and service terms vary by location and provider.",
    type: "website",
  },
};

export default function MainLandingPage() {
  return <PublicHome />;
}
