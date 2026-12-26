import type { Metadata } from "next";
import Link from "next/link";
import { Clock } from "lucide-react";
import { mailtoHref, site, telHref } from "@/config/site";
import {
  LEGAL_LAST_UPDATED,
  LegalContactBox,
  LegalDocument,
  LegalList,
  LegalSection,
} from "@/components/LegalDocument";
import { Footer } from "../Footer";

const REFUND_TITLE = "Refund & Cancellation Policy";
const REFUND_DESCRIPTION = `Refund & Cancellation Policy for ${site.brandName} (${site.city}) — ₹0 risk during free sample demo, advance rules once custom coding begins, clear milestone cancellation terms, and 5-7 business day refund processing.`;

export const metadata: Metadata = {
  title: REFUND_TITLE,
  description: REFUND_DESCRIPTION,
  alternates: {
    canonical: "/refund-policy",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/refund-policy",
    siteName: site.brandName,
    title: `${REFUND_TITLE} | ${site.brandName}`,
    description: REFUND_DESCRIPTION,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${site.brandName} — Refund & Cancellation Policy.`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${REFUND_TITLE} | ${site.brandName}`,
    description: REFUND_DESCRIPTION,
    creator: "@softwarepronagpur",
    images: ["/opengraph-image"],
  },
};

const MILESTONE_RULES = [
  {
    stage: "01",
    name: "Free Sample Demo",
    paid: "₹0",
    rule: "Cancel anytime before approval with zero penalty, zero fee, and zero obligation.",
  },
  {
    stage: "02",
    name: "Post-Advance, Pre-Kickoff",
    paid: "50%",
    rule: "If cancelled in writing before custom coding starts, eligible for refund minus non-recoverable payment gateway fees and third-party costs already incurred.",
  },
  {
    stage: "03",
    name: "Active Custom Build",
    paid: "50%",
    rule: "Once custom coding or design work begins, the 50% advance is non-refundable as engineering capacity is committed. You are not billed the remaining 50% if halted early.",
  },
  {
    stage: "04",
    name: "Final Approval & Handover",
    paid: "100%",
    rule: "After staging approval, live launch, or source code handover, payments are non-refundable. In-scope defects are resolved under post-launch bug-fix support.",
  },
] as const;

export default function RefundPolicyPage() {
  return (
    <main className="overflow-x-clip">
      <LegalDocument
        active="refund"
        eyebrow="legal / 03-refund-policy"
        title="Refund &"
        highlight="Cancellation Policy"
        lead={`Transparent, payment-gateway-ready rules covering free sample demos, custom development advances, milestone cancellations, third-party actuals, and refund settlement timelines for ${site.brandName}.`}
        meta={[
          { label: "Last Updated", value: LEGAL_LAST_UPDATED },
          { label: "Refund Timeline", value: "5-7 Business Days" },
          { label: "Settlement Method", value: "Original Payment Mode" },
        ]}
        summary={[
          {
            label: "Free Demo Phase",
            value: "₹0 Risk",
            detail: "Pay nothing until you review and approve the working demo.",
          },
          {
            label: "Advance Rule",
            value: "Non-Refundable",
            detail: "Once custom coding begins and build capacity is locked.",
          },
          {
            label: "Eligible Refunds",
            value: "5-7 Days",
            detail: "Business days back to your original payment method.",
          },
        ]}
      >
        <LegalSection
          index="01"
          id="free-demo-risk"
          title="Zero Risk During the Free Sample Demo"
          isFirst
        >
          <p className="m-0">
            Before you pay a single rupee, {site.brandName} builds a free
            sample preview so you can inspect the look, feel, and mobile speed
            first. You carry{" "}
            <strong className="font-mono tabular" style={{ color: "var(--text)" }}>
              ₹0 financial risk
            </strong>{" "}
            throughout this discovery and demo phase — if the sample is not the
            right fit, simply tell us and walk away with zero cancellation fees
            or hidden charges.
          </p>
        </LegalSection>

        <LegalSection
          index="02"
          id="advance-policy"
          title="50% Advance Once Custom Coding Begins"
        >
          <p className="m-0">
            Because our projects run on rapid 3–5 day delivery sprints, paying
            the{" "}
            <strong className="font-mono tabular" style={{ color: "var(--text)" }}>
              50% advance
            </strong>{" "}
            and approving the scope immediately reserves dedicated engineering
            time, design effort, and custom architecture work. Accordingly:
          </p>
          <LegalList
            items={[
              <>
                <strong style={{ color: "var(--text)" }}>Non-refundable once coding begins:</strong>{" "}
                Once custom coding, layout implementation, or backend
                integration has started, the 50% advance is{" "}
                <strong style={{ color: "var(--text)" }}>non-refundable</strong>.
              </>,
              <>
                <strong style={{ color: "var(--text)" }}>Pre-kickoff exception:</strong>{" "}
                If you cancel in writing after paying the advance but{" "}
                <em>strictly before</em> custom coding begins (prior to our
                written kickoff confirmation), the advance may be refunded after
                deducting any non-recoverable payment gateway charges, bank fees,
                or already-purchased third-party items.
              </>,
              <>
                <strong style={{ color: "var(--text)" }}>Studio-initiated cancellation:</strong>{" "}
                If {site.brandName} is unable to commence or complete the agreed
                scope solely due to our inability to deliver (and not due to
                delayed client content or approvals), we will issue a full or
                pro-rata refund for the undelivered portion.
              </>,
            ]}
          />
        </LegalSection>

        <LegalSection
          index="03"
          id="milestone-rules"
          title="Milestone Cancellation Rules"
        >
          <p className="m-0">
            Every project follows four clear stages so both sides know exactly
            where cancellation and refunds apply:
          </p>

          <div className="mt-4 grid grid-cols-1 gap-3">
            {MILESTONE_RULES.map((m) => (
              <div
                key={m.stage}
                className="p-4"
                style={{
                  borderRadius: "var(--radius-sm)",
                  border: "var(--border-w) solid var(--border)",
                  background: "var(--card-2)",
                }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="font-mono tabular text-[11px] font-bold tracking-[0.08em]"
                      style={{ color: "var(--accent-bright)" }}
                    >
                      STAGE {m.stage}
                    </span>
                    <span
                      className="text-[14.5px] font-bold tracking-[-0.01em]"
                      style={{
                        color: "var(--text)",
                        fontFamily:
                          "var(--font-display), var(--font-sans), system-ui",
                      }}
                    >
                      {m.name}
                    </span>
                  </div>
                  <span
                    className="px-2 py-0.5 font-mono tabular text-[11px] font-bold"
                    style={{
                      borderRadius: "var(--radius-sm)",
                      border: "var(--border-w) solid var(--border)",
                      background: "var(--card)",
                      color: "var(--text)",
                    }}
                  >
                    {m.paid} Paid
                  </span>
                </div>
                <p
                  className="m-0 mt-2 text-[13.5px] leading-[1.6]"
                  style={{ color: "var(--text-muted)" }}
                >
                  {m.rule}
                </p>
              </div>
            ))}
          </div>

          <p className="m-0 mt-3 text-[13.5px]">
            Full intellectual property and source code ownership transfer only
            after 100% final payment clears, as outlined in our{" "}
            <Link
              href="/terms"
              className="legal-inline-link font-semibold no-underline"
              style={{ color: "var(--accent-bright)" }}
            >
              Terms &amp; Conditions
            </Link>
            .
          </p>
        </LegalSection>

        <LegalSection
          index="04"
          id="third-party-costs"
          title="Third-Party & Pass-Through Expenses"
        >
          <p className="m-0">
            Domain name registrations, web hosting plans, SSL certificates,
            business email accounts, WhatsApp Business API credits, stock media,
            paid plugins, or software licences purchased at actuals on your
            behalf are strictly{" "}
            <strong style={{ color: "var(--text)" }}>non-refundable</strong>{" "}
            once provisioned, as those charges are paid directly to external
            providers and governed by their own refund terms.
          </p>
        </LegalSection>

        <LegalSection
          index="05"
          id="duplicate-payments"
          title="Duplicate or Failed Transactions"
        >
          <p className="m-0">
            If your bank account or card is debited more than once for the same
            invoice, or debited during a failed gateway transaction without
            order confirmation, share the payment reference / UTR number within{" "}
            <span className="font-mono tabular" style={{ color: "var(--text)" }}>
              7 days
            </span>
            . Once reconciled with our bank or payment gateway, verified
            duplicate or excess amounts are refunded in full.
          </p>
        </LegalSection>

        <LegalSection
          index="06"
          id="processing-timeline"
          title="5-7 Business Day Refund Processing Timeline"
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
            <Clock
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
                Approved Refund SLA
              </div>
              <p
                className="m-0 mt-1 font-mono tabular text-[15px] font-bold"
                style={{ color: "var(--text)" }}
              >
                5-7 Business Days
              </p>
              <p
                className="m-0 mt-1 text-[13px] leading-[1.55]"
                style={{ color: "var(--text-muted)" }}
              >
                All approved eligible refunds are initiated back to the{" "}
                <strong style={{ color: "var(--text)" }}>
                  original payment method
                </strong>{" "}
                (UPI, NEFT/IMPS bank transfer, card, or payment gateway) within
                5-7 business days of written refund approval. Final posting in
                your account may depend on your bank or card issuer&apos;s
                settlement cycle.
              </p>
            </div>
          </div>
        </LegalSection>

        <LegalSection
          index="07"
          id="how-to-request"
          title="How to Request a Cancellation or Refund"
        >
          <p className="m-0">
            Email{" "}
            <a
              href={`${mailtoHref}?subject=${encodeURIComponent("Cancellation / Refund Request")}`}
              className="legal-inline-link break-all font-mono text-[13px] font-semibold no-underline"
              style={{ color: "var(--accent-bright)" }}
            >
              {site.email}
            </a>{" "}
            or reach us on{" "}
            <a
              href={telHref}
              className="legal-inline-link font-mono tabular text-[13px] font-semibold no-underline"
              style={{ color: "var(--accent-bright)" }}
            >
              {site.phoneDisplay}
            </a>{" "}
            with your project name, invoice or UTR/payment reference, date of
            payment, and brief reason. We acknowledge every request within 48
            hours and send written confirmation of eligibility before initiating
            any refund.
          </p>

          <LegalContactBox
            eyebrow="Billing & Refund Desk"
            heading={site.brandName}
            note={`Any dispute arising under this policy is subject to Indian law and the exclusive jurisdiction of competent courts in ${site.city}.`}
          />
        </LegalSection>
      </LegalDocument>

      <Footer />
    </main>
  );
}
