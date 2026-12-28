import type { Metadata } from "next";
import { BillingStudio } from "@/components/billing/BillingStudio";

export const metadata: Metadata = {
  title: {
    absolute: "Quotation & Bill of Supply Studio",
  },
  robots: {
    index: false,
    follow: false,
  },
};

/**
 * Unlisted internal tool — deliberately absent from the navbar, footer,
 * sitemap and robots.txt allow-list. Access is gated by the Studio PIN.
 */
export default function BillingPage() {
  return <BillingStudio />;
}
