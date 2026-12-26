/**
 * Single source of truth for every contact detail + site-level fact.
 *
 * The ONLY place you should edit. Change the raw values in `site` below and
 * every derived link (tel:, wa.me, mailto:) and display string re-computes
 * automatically — the navbar, hero, before/after slider, portfolio drawer,
 * estimator, footer and social preview metadata all import from here.
 *
 * 10-second update rule:
 *   - new phone  = edit `phoneRaw` (E.164 digits, no "+")
 *   - new email  = edit `email`
 *   - new domain = edit `siteUrl` (or set NEXT_PUBLIC_SITE_URL in env)
 */
const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://climbing-management.vercel.app"
).replace(/\/+$/, "");

export const site = {
  brandName: "Climbing Management Services",
  subLabel: "Digital & Tech Studio",
  /**
   * Production origin used to build absolute URLs (OpenGraph image,
   * canonical, sitemap, robots). Override with NEXT_PUBLIC_SITE_URL or
   * change the fallback below when moving to a custom .in domain.
   */
  siteUrl: SITE_URL,
  /** Alias kept in sync with `siteUrl` for existing callers. */
  baseUrl: SITE_URL,
  /** Raw E.164 digits without the leading "+". */
  phoneRaw: "919545254085",
  /** How the phone is presented in the UI. */
  phoneDisplay: "+91 95452 54085",
  email: "hello.climbingmanagement@gmail.com",
  address: "Plot No. 16, Dhobale Layout, Faras, Koradi Road, Nagpur - 440030",
  streetAddress: "Plot No. 16, Dhobale Layout, Faras, Koradi Road",
  addressLocality: "Nagpur",
  addressRegion: "Maharashtra",
  postalCode: "440030",
  addressCountry: "IN",
  city: "Nagpur, Maharashtra",
  areaServed: ["Nagpur", "Maharashtra", "India"] as readonly string[],
  priceRange: "INR 4,999 - INR 50,000",
  serviceTypes: [
    "Website Development",
    "Custom Web Applications",
    "Micro-SaaS Development",
    "Mobile App Development",
  ] as readonly string[],
  logoPath: "/logo.png",
  /** Optional Udyam (MSME) registration number; shown in Footer only when non-empty. */
  udyamNumber: "",
  /** Optional GST identification number; shown in Footer only when non-empty. */
  gstin: "",
} as const;

export const siteConfig = site;

export type Site = typeof site;

/* ------------------------------------------------------------------ */
/* Derived links — computed from `site`, never typed by hand.          */
/* ------------------------------------------------------------------ */

/** tel: link for call-to-action buttons */
export const telHref = `tel:+${site.phoneRaw}`;

/** Base wa.me endpoint (no message). */
export const whatsappBaseUrl = `https://wa.me/${site.phoneRaw}`;

/** wa.me deep link with a pre-filled message. */
export const waHref = (message: string) =>
  `${whatsappBaseUrl}?text=${encodeURIComponent(message)}`;

/** mailto: link */
export const mailtoHref = `mailto:${site.email}`;

/** Convenience re-export so callers can import the display string directly. */
export const phoneDisplay = site.phoneDisplay;
