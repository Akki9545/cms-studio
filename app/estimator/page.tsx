import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { Estimator } from "../Estimator";
import { Footer } from "../Footer";

const PAGE_TITLE = "Instant Website & App Cost Estimator (INR)";
const FULL_TITLE = `${PAGE_TITLE} | ${siteConfig.brandName}`;
const PAGE_DESCRIPTION =
  "Calculate an instant INR estimate for your business website, e-commerce store, or custom SaaS web app in 60 seconds. Choose add-ons and lock your quote directly on WhatsApp.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: "/estimator",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/estimator",
    siteName: siteConfig.brandName,
    title: FULL_TITLE,
    description: PAGE_DESCRIPTION,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${siteConfig.brandName} — Instant Website & App Cost Estimator in INR.`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: FULL_TITLE,
    description: PAGE_DESCRIPTION,
    creator: "@softwarepronagpur",
    images: ["/opengraph-image"],
  },
};

export default function EstimatorPage() {
  return (
    <main className="overflow-x-clip">
      <Estimator />
      <Footer />
    </main>
  );
}
