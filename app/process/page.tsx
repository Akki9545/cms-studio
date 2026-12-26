import type { Metadata } from "next";
import { FAQ_ITEMS } from "@/config/faqs";
import { siteConfig } from "@/config/site";
import { HowWeWork } from "../HowWeWork";
import { FaqAccordion } from "./FaqAccordion";
import { Footer } from "../Footer";

const PAGE_TITLE = "How We Build Websites in 5 Days — Process & FAQs";
const FULL_TITLE = `${PAGE_TITLE} | ${siteConfig.brandName}`;
const PAGE_DESCRIPTION =
  "How Climbing Management Services builds and launches websites in 5 days — free sample demo first, 50% advance payment rule, full domain and code ownership, and direct Nagpur support.";

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_ITEMS.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: "/process",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/process",
    siteName: siteConfig.brandName,
    title: FULL_TITLE,
    description: PAGE_DESCRIPTION,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${siteConfig.brandName} — How We Build Websites in 5 Days Process & FAQs.`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: FULL_TITLE,
    description: PAGE_DESCRIPTION,
    creator: "@climbingmgmt",
    images: ["/opengraph-image"],
  },
};

export default function ProcessPage() {
  return (
    <main className="overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <HowWeWork />
      <FaqAccordion />
      <Footer />
    </main>
  );
}
