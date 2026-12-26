import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { Portfolio } from "../portfolio/Section";
import { Footer } from "../Footer";

const PAGE_TITLE = "Live Web, Mobile App & SaaS Portfolio | Nagpur Tech Studio";
const PAGE_DESCRIPTION =
  "Explore live web platforms, Flutter mobile apps, and micro-SaaS products built by Climbing Management Services in Nagpur — including SahiLimit, UseLo, and local business lead-gen demos.";

export const metadata: Metadata = {
  title: {
    absolute: PAGE_TITLE,
  },
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: "/work",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/work",
    siteName: siteConfig.brandName,
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${siteConfig.brandName} — Live Web, Mobile App & SaaS Portfolio.`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    creator: "@climbingmgmt",
    images: ["/opengraph-image"],
  },
};

export default function WorkPage() {
  return (
    <main className="overflow-x-clip">
      <Portfolio />
      <Footer />
    </main>
  );
}
