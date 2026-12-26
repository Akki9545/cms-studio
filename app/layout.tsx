import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { siteConfig, whatsappBaseUrl } from "@/config/site";
import { ThemeVibeProvider } from "./theme-vibe";
import { Navbar } from "./Navbar";
import { ThemeSwitcher } from "./ThemeSwitcher";
import "./globals.css";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/* Type system — 3 roles, all self-hosted via next/font/google.        */
/*   --font-display : Space Grotesk  (display / headings)             */
/*   --font-sans    : Inter          (body UI)                        */
/*   --font-mono    : JetBrains Mono (prices, metrics, eyebrows)      */
/* ------------------------------------------------------------------ */
const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

/* ------------------------------------------------------------------ */
/* SEO + social metadata — every contact fact sourced from config/site */
/* ------------------------------------------------------------------ */

const DEFAULT_TITLE =
  "Website & Custom App Development Studio in Nagpur | Software Pro";

const DESCRIPTION =
  "Website & custom app development studio in Nagpur, India. High-converting business websites, e-commerce stores, micro-SaaS, and mobile apps live in 5 days with direct WhatsApp lead capture.";

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": ["ProfessionalService", "LocalBusiness"],
  name: `${siteConfig.brandName} — ${siteConfig.subLabel}`,
  url: siteConfig.siteUrl,
  logo: `${siteConfig.siteUrl}${siteConfig.logoPath}`,
  image: `${siteConfig.siteUrl}/opengraph-image`,
  description: DESCRIPTION,
  telephone: siteConfig.phoneDisplay,
  email: siteConfig.email,
  priceRange: siteConfig.priceRange,
  address: {
    "@type": "PostalAddress",
    streetAddress: siteConfig.streetAddress,
    addressLocality: siteConfig.addressLocality,
    addressRegion: siteConfig.addressRegion,
    postalCode: siteConfig.postalCode,
    addressCountry: siteConfig.addressCountry,
  },
  areaServed: siteConfig.areaServed.map((name) => ({
    "@type":
      name === "India" ? "Country" : name === "Maharashtra" ? "State" : "City",
    name,
  })),
  serviceType: [...siteConfig.serviceTypes],
  sameAs: [whatsappBaseUrl],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: DEFAULT_TITLE,
    template: `%s | ${siteConfig.brandName}`,
  },
  description: DESCRIPTION,
  keywords: [
    "website development Nagpur",
    "custom app development Nagpur",
    "Nagpur tech studio",
    "custom business apps",
    "e-commerce website Nagpur",
    "WhatsApp business automation",
    "micro-SaaS development India",
    "mobile app development Nagpur",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: siteConfig.brandName,
    title: DEFAULT_TITLE,
    description: DESCRIPTION,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Software Pro — high-converting websites and custom business apps, live in 5 days.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DESCRIPTION,
    creator: "@softwarepronagpur",
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [{ url: "/icon.png", type: "image/png" }],
    apple: [{ url: "/apple-icon.png", type: "image/png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={cn(inter.variable, spaceGrotesk.variable, jetbrainsMono.variable, "font-sans")}>
      <body className="antialiased font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <ThemeVibeProvider>
          <Navbar />
          {children}
          <ThemeSwitcher />
        </ThemeVibeProvider>
      </body>
    </html>
  );
}
