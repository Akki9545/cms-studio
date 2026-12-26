import type { Metadata } from "next";
import Link from "next/link";
import { Scale } from "lucide-react";
import { site } from "@/config/site";
import {
  LEGAL_LAST_UPDATED,
  LegalContactBox,
  LegalDocument,
  LegalList,
  LegalSection,
  siteDomainLabel,
} from "@/components/LegalDocument";
import { Footer } from "../Footer";

const TERMS_TITLE = "Terms & Conditions";
const TERMS_DESCRIPTION = `Terms & Conditions for ${site.brandName} (${site.city}) — free sample demo terms, 50% advance payment policy, revisions, full IP and source code handover, actuals domain/hosting billing, and ${site.city} jurisdiction.`;

export const metadata: Metadata = {
  title: TERMS_TITLE,
  description: TERMS_DESCRIPTION,
  alternates: {
    canonical: "/terms",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/terms",
    siteName: site.brandName,
    title: `${TERMS_TITLE} | ${site.brandName}`,
    description: TERMS_DESCRIPTION,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${site.brandName} — Terms & Conditions.`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${TERMS_TITLE} | ${site.brandName}`,
    description: TERMS_DESCRIPTION,
    creator: "@softwarepronagpur",
    images: ["/opengraph-image"],
  },
};

export default function TermsPage() {
  return (
    <main className="overflow-x-clip">
      <LegalDocument
        active="terms"
        eyebrow="legal / 02-terms-and-conditions"
        title="Terms &"
        highlight="Conditions"
        lead={`Plain-language commercial terms governing sample demos, custom website and app development, payments, source code ownership, and third-party infrastructure provided by ${site.brandName}.`}
        meta={[
          { label: "Last Updated", value: LEGAL_LAST_UPDATED },
          { label: "Currency & Billing", value: "INR (₹) · Direct Actuals" },
          { label: "Jurisdiction", value: site.city },
        ]}
        summary={[
          {
            label: "Sample Demo",
            value: "₹0 Risk",
            detail: "Working preview built before you approve any estimate.",
          },
          {
            label: "Payment Split",
            value: "50% / 50%",
            detail: "50% advance to start custom work; 50% on final sign-off.",
          },
          {
            label: "Code & IP Handover",
            value: "100% Yours",
            detail: "Full ownership transfers after 100% final payment clears.",
          },
        ]}
      >
        <LegalSection
          index="01"
          id="acceptance"
          title="Acceptance of Terms"
          isFirst
        >
          <p className="m-0">
            By requesting a sample demo, approving a written or WhatsApp
            estimate, making an advance payment, or using{" "}
            <span className="font-mono text-[13px]" style={{ color: "var(--text)" }}>
              {siteDomainLabel()}
            </span>
            , you agree to these Terms &amp; Conditions with{" "}
            <strong style={{ color: "var(--text)" }}>{site.brandName}</strong>{" "}
            (&ldquo;we&rdquo;, &ldquo;our&rdquo;, &ldquo;us&rdquo;). Any
            project-specific scope agreed in writing over email or WhatsApp
            forms part of your engagement alongside these terms.
          </p>
        </LegalSection>

        <LegalSection
          index="02"
          id="free-sample-demo"
          title="Free Sample Demo Terms"
        >
          <p className="m-0">
            We offer a complimentary working sample demo before you commit to a
            paid build so you can evaluate real design and speed first:
          </p>
          <LegalList
            items={[
              <>
                <strong style={{ color: "var(--text)" }}>No obligation:</strong>{" "}
                The initial sample demo is provided at{" "}
                <strong className="font-mono tabular" style={{ color: "var(--text)" }}>
                  ₹0
                </strong>{" "}
                with no payment obligation if you choose not to proceed.
              </>,
              <>
                <strong style={{ color: "var(--text)" }}>Preview licence only:</strong>{" "}
                Until a project is formally commissioned and paid in full, all
                code, layouts, templates, and preview hosting for the sample
                demo remain the sole property of {site.brandName}. Demo links
                may not be copied, scraped, or deployed elsewhere without
                written consent.
              </>,
              <>
                <strong style={{ color: "var(--text)" }}>Expiry:</strong>{" "}
                Uncommissioned demo previews may be archived or taken offline
                after{" "}
                <span className="font-mono tabular" style={{ color: "var(--text)" }}>
                  14 days
                </span>{" "}
                of inactivity.
              </>,
            ]}
          />
        </LegalSection>

        <LegalSection
          index="03"
          id="payment-terms"
          title="50% Advance & Payment Schedule"
        >
          <p className="m-0">
            All project fees are quoted in Indian Rupees (
            <span className="font-mono" style={{ color: "var(--text)" }}>
              INR / ₹
            </span>
            ). Custom engineering begins once the scope and estimate are
            approved in writing:
          </p>
          <LegalList
            items={[
              <>
                <strong className="font-mono tabular" style={{ color: "var(--text)" }}>
                  50% Advance to Start:
                </strong>{" "}
                Locks your build slot and initiates custom design, coding, and
                integration work.
              </>,
              <>
                <strong className="font-mono tabular" style={{ color: "var(--text)" }}>
                  50% Final Balance:
                </strong>{" "}
                Due upon completion and verification of your finished project on
                our staging preview, prior to production launch and final
                handover.
              </>,
              <>
                <strong style={{ color: "var(--text)" }}>Taxes &amp; cancellation:</strong>{" "}
                Where statutory taxes (such as GST) apply, they are clearly
                shown on the invoice before payment. Cancellation and refund
                rules are governed by our{" "}
                <Link
                  href="/refund-policy"
                  className="legal-inline-link font-semibold no-underline"
                  style={{ color: "var(--accent-bright)" }}
                >
                  Refund &amp; Cancellation Policy
                </Link>
                .
              </>,
            ]}
          />
        </LegalSection>

        <LegalSection
          index="04"
          id="revision-policy"
          title="Revisions, Scope & Timelines"
        >
          <p className="m-0">
            Standard delivery targets (such as 3 days for business websites, 5
            days for e-commerce/catalog stores, or 10+ days for custom web apps)
            commence only after both the 50% advance and required client assets
            (logo, text, product data, pricing, or approvals) are received.
          </p>
          <LegalList
            items={[
              <>
                <strong style={{ color: "var(--text)" }}>Included revisions:</strong>{" "}
                Every build includes up to{" "}
                <strong className="font-mono tabular" style={{ color: "var(--text)" }}>
                  2 structured revision rounds
                </strong>{" "}
                within the agreed scope — covering text edits, image swaps,
                colour tuning, spacing fixes, and minor layout refinements.
              </>,
              <>
                <strong style={{ color: "var(--text)" }}>Out-of-scope additions:</strong>{" "}
                New pages, custom modules, extra integrations, or full visual
                direction changes requested after scope approval are quoted
                separately as change requests and approved before work begins.
              </>,
              <>
                <strong style={{ color: "var(--text)" }}>Client content warranty:</strong>{" "}
                You confirm you hold legal rights to use any logos, photos,
                product copy, trademarks, or testimonials supplied to us for
                your site or app.
              </>,
            ]}
          />
        </LegalSection>

        <LegalSection
          index="05"
          id="ip-handover"
          title="Full Source Code & IP Handover"
        >
          <p className="m-0">
            No lock-in, no hostage codebases. Upon receipt of{" "}
            <strong className="font-mono tabular" style={{ color: "var(--text)" }}>
              100% of the final agreed payment
            </strong>
            , all right, title, and interest in the custom-built source code,
            bespoke graphics, and final project deliverables created
            specifically for your engagement transfer cleanly to you.
          </p>
          <LegalList
            items={[
              "Until 100% payment clears, ownership of custom deliverables remains with us.",
              "Third-party open-source libraries, web fonts, stock imagery, and platform SDKs remain governed by their respective licences.",
              "General reusable utilities and internal engineering know-how remain ours, while your specific finished product is fully yours.",
              "Unless you request confidentiality in writing before launch, we may list the completed project name, summary, and public preview screenshot in our studio portfolio.",
            ]}
          />
        </LegalSection>

        <LegalSection
          index="06"
          id="domain-hosting"
          title="Domain, Hosting & Third-Party Costs"
        >
          <p className="m-0">
            We believe in transparent ownership and zero hidden markups:
          </p>
          <LegalList
            items={[
              <>
                <strong style={{ color: "var(--text)" }}>Billed directly at actuals:</strong>{" "}
                Domain names, web hosting, SSL upgrades, business email suites,
                WhatsApp Business API usage, SMS gateways, payment gateway
                charges, and third-party SaaS subscriptions are billed strictly
                at actual provider rates — never inflated.
              </>,
              <>
                <strong style={{ color: "var(--text)" }}>Your account, your ownership:</strong>{" "}
                Domains and hosting are registered directly under your name,
                email, and billing account whenever supported, ensuring 100%
                administrative control from day one.
              </>,
              <>
                <strong style={{ color: "var(--text)" }}>External outages:</strong>{" "}
                Renewals, uptime SLAs, and policy changes of third-party
                providers remain governed by those providers&apos; terms.
              </>,
            ]}
          />
        </LegalSection>

        <LegalSection
          index="07"
          id="support-liability"
          title="Post-Launch Support & Limitation of Liability"
        >
          <p className="m-0">
            We fix genuine bugs within the originally delivered scope for{" "}
            <span className="font-mono tabular" style={{ color: "var(--text)" }}>
              14 days
            </span>{" "}
            after live launch at no extra cost. Ongoing content updates, new
            features, backups, or uptime monitoring may be engaged separately
            through a monthly maintenance plan or ad-hoc quote.
          </p>
          <p className="m-0">
            To the maximum extent permitted under applicable Indian law,{" "}
            {site.brandName}&apos;s total aggregate liability arising from any
            engagement is capped at the total project fees actually paid by you
            for that specific project. We are not liable for indirect,
            incidental, or consequential losses, including lost revenue, ad
            spend, or outages caused by third-party hosts, payment gateways, or
            client-side changes after handover.
          </p>
        </LegalSection>

        <LegalSection
          index="08"
          id="jurisdiction"
          title="Governing Law & Jurisdiction"
        >
          <div
            className="flex items-start gap-3 p-4"
            style={{
              borderRadius: "var(--radius-sm)",
              border:
                "var(--border-w) solid color-mix(in srgb, var(--accent) 45%, var(--border))",
              background: "var(--card-2)",
            }}
          >
            <Scale
              size={18}
              className="mt-0.5 shrink-0"
              style={{ color: "var(--accent-bright)" }}
              aria-hidden="true"
            />
            <div className="min-w-0">
              <div
                className="font-mono text-[10px] font-bold uppercase tracking-[0.14em]"
                style={{ color: "var(--accent-bright)" }}
              >
                Exclusive Jurisdiction
              </div>
              <p
                className="m-0 mt-1 text-[14px] font-semibold leading-[1.55]"
                style={{ color: "var(--text)" }}
              >
                Jurisdiction: {site.city}
              </p>
              <p
                className="m-0 mt-1 text-[13px] leading-[1.55]"
                style={{ color: "var(--text-muted)" }}
              >
                These Terms &amp; Conditions are governed by and construed in
                accordance with the laws of India. Before initiating formal
                proceedings, both parties agree to attempt good-faith resolution
                in writing. Any unresolved dispute shall be subject to the
                exclusive jurisdiction of the competent courts in {site.city}.
              </p>
            </div>
          </div>
        </LegalSection>

        <LegalSection index="09" id="contact" title="Studio Contact Details">
          <p className="m-0">
            Questions about an estimate, contract term, or project handover can
            be sent directly to our studio office:
          </p>
          <LegalContactBox
            eyebrow="Contract & Legal Notices"
            heading={site.brandName}
            note={`Please include your project name and estimate or invoice reference for faster turnaround.`}
          />
        </LegalSection>
      </LegalDocument>

      <Footer />
    </main>
  );
}
