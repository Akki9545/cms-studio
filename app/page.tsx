import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { Hero } from "./Hero";
import { Engineered } from "./Engineered";
import MetricsBento from "@/components/MetricsBento";
import { Footer } from "./Footer";

const PAGE_TITLE =
  "Website & Custom App Development Studio in Nagpur | Software Pro";
const PAGE_DESCRIPTION =
  "Custom websites, e-commerce stores, micro-SaaS, and mobile apps built in Nagpur and live in 5 days. Book a free sample demo from Software Pro.";

export const metadata: Metadata = {
  title: {
    absolute: PAGE_TITLE,
  },
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: siteConfig.brandName,
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${siteConfig.brandName} — Website & Custom App Development Studio in Nagpur.`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    creator: "@softwarepronagpur",
    images: ["/opengraph-image"],
  },
};

export default function Home() {
  return (
    <main className="overflow-x-clip">
      <Hero />
      <Engineered />
      <MetricsBento />
      <Footer />
    </main>
  );
}
