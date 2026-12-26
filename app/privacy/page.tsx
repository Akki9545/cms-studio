import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import { mailtoHref, site, telHref } from "@/config/site";
import {
  LEGAL_LAST_UPDATED,
  LegalContactBox,
  LegalDocument,
  LegalList,
  LegalSection,
  siteDomainLabel,
} from "@/components/LegalDocument";
import { Footer } from "../Footer";

const PRIVACY_TITLE = "Privacy Policy";
const PRIVACY_DESCRIPTION = `Privacy Policy for ${site.brandName} (${site.city}) — aligned with India's IT Act, 2000 and Digital Personal Data Protection Act, 2023. Zero data selling, clear deletion process, and Grievance Officer contact details.`;

export const metadata: Metadata = {
  title: PRIVACY_TITLE,
  description: PRIVACY_DESCRIPTION,
  alternates: {
    canonical: "/privacy",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/privacy",
    siteName: site.brandName,
    title: `${PRIVACY_TITLE} | ${site.brandName}`,
    description: PRIVACY_DESCRIPTION,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${site.brandName} — Privacy Policy.`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${PRIVACY_TITLE} | ${site.brandName}`,
    description: PRIVACY_DESCRIPTION,
    creator: "@softwarepronagpur",
    images: ["/opengraph-image"],
  },
};

export default function PrivacyPolicyPage() {
  return (
    <main className="overflow-x-clip">
      <LegalDocument
        active="privacy"
        eyebrow="legal / 01-privacy-policy"
        title="Privacy"
        highlight="Policy"
        lead={`How ${site.brandName} collects, uses, safeguards, and deletes personal contact and enquiry data in accordance with India's Information Technology Act, 2000 and the Digital Personal Data Protection Act, 2023 (DPDP Act).`}
        meta={[
          { label: "Last Updated", value: LEGAL_LAST_UPDATED },
          { label: "Applies To", value: siteDomainLabel() },
          { label: "Governing Framework", value: "IT Act & DPDP Act, India" },
        ]}
        summary={[
          {
            label: "Data Collected",
            value: "Enquiry Only",
            detail: "Name, phone, email, and project brief you share directly.",
          },
          {
            label: "Data Selling",
            value: "Zero",
            detail: "We never sell, rent, or trade your details to third parties.",
          },
          {
            label: "Deletion SLA",
            value: "7 Business Days",
            detail: "Target turnaround on email or phone erasure requests.",
          },
        ]}
      >
        <LegalSection index="01" id="scope" title="Who We Are & Scope" isFirst>
          <p className="m-0">
            This Privacy Policy explains how{" "}
            <strong style={{ color: "var(--text)" }}>{site.brandName}</strong>{" "}
            (&ldquo;we&rdquo;, &ldquo;our&rdquo;, &ldquo;us&rdquo;), operating
            from {site.city}, handles personal information when you visit{" "}
            <span className="font-mono text-[13px]" style={{ color: "var(--text)" }}>
              {siteDomainLabel()}
            </span>
            , use our project estimator, request a free sample demo, or contact
            us via WhatsApp, phone, or email.
          </p>
          <p className="m-0">
            This policy is published in alignment with the Information
            Technology Act, 2000, the IT (Reasonable Security Practices and
            Procedures and Sensitive Personal Data or Information) Rules, 2011,
            and the Digital Personal Data Protection Act, 2023 (India).
          </p>
        </LegalSection>

        <LegalSection
          index="02"
          id="data-collected"
          title="Contact & Enquiry Data We Collect"
        >
          <p className="m-0">
            We follow data minimisation and collect only the information you
            voluntarily provide to evaluate or start a project with us:
          </p>
          <LegalList
            items={[
              <>
                <strong style={{ color: "var(--text)" }}>Identity &amp; contact details:</strong>{" "}
                Your name, business or brand name, phone or WhatsApp number,
                email address, and city or service location.
              </>,
              <>
                <strong style={{ color: "var(--text)" }}>Project enquiry details:</strong>{" "}
                Website or app requirements, feature selections submitted from
                our Estimator, preferred timelines, and any brand assets or
                reference links you choose to share.
              </>,
              <>
                <strong style={{ color: "var(--text)" }}>Communication records:</strong>{" "}
                Messages exchanged on WhatsApp, email, or phone regarding sample
                demos, estimates, invoices, and post-launch support.
              </>,
            ]}
          />
          <p className="m-0">
            We do <strong style={{ color: "var(--text)" }}>not</strong> request
            or store card numbers, UPI PINs, banking passwords, Aadhaar numbers,
            or biometric data on this website. Any paid invoice transaction is
            processed directly through your bank, UPI app, or an authorized
            payment gateway under their own privacy and security policies.
          </p>
        </LegalSection>

        <LegalSection
          index="03"
          id="how-we-use"
          title="How We Use Your Information"
        >
          <p className="m-0">
            We process your data strictly for legitimate business purposes tied
            to your enquiry or active project, and only with your voluntary
            submission or contractual necessity:
          </p>
          <LegalList
            items={[
              "Responding to enquiries and preparing a tailored free sample demo.",
              "Drafting project estimates, GST/non-GST invoices, and written scopes.",
              "Designing, developing, launching, and supporting your website or custom application.",
              "Sending necessary service updates, maintenance reminders, or legal notices.",
              "Complying with applicable Indian tax, accounting, and statutory obligations.",
            ]}
          />
        </LegalSection>

        <LegalSection
          index="04"
          id="zero-data-selling"
          title="Zero Data Selling & Limited Sharing"
        >
          <div
            className="flex items-start gap-3 p-4"
            style={{
              borderRadius: "var(--radius-sm)",
              border: "var(--border-w) solid var(--border)",
              background: "var(--card-2)",
            }}
          >
            <ShieldCheck
              size={18}
              className="mt-0.5 shrink-0"
              style={{ color: "var(--accent-bright)" }}
              aria-hidden="true"
            />
            <p className="m-0 text-[13.5px] leading-[1.6]" style={{ color: "var(--text)" }}>
              We never sell, rent, lease, or trade your personal or business
              contact information to marketers, lead brokers, or advertising
              networks.
            </p>
          </div>
          <p className="m-0">
            Limited disclosure happens only when strictly required to serve your
            request: for example, standard communication or infrastructure
            providers (such as web hosting, email delivery, domain registrars,
            or WhatsApp when you initiate a chat), professional accounting
            support for invoicing, or lawful requests from Indian courts or
            government authorities.
          </p>
        </LegalSection>

        <LegalSection
          index="05"
          id="analytics-storage"
          title="Analytics, Cookies & Local Storage"
        >
          <p className="m-0">
            This website is built to stay lightweight and respect visitor
            privacy:
          </p>
          <LegalList
            items={[
              <>
                <strong style={{ color: "var(--text)" }}>No ad trackers:</strong>{" "}
                We do not deploy third-party advertising pixels, retargeting
                tags, or cross-site behavioural profiling cookies on{" "}
                <span className="font-mono text-[13px]" style={{ color: "var(--text)" }}>
                  {siteDomainLabel()}
                </span>
                .
              </>,
              <>
                <strong style={{ color: "var(--text)" }}>Functional theme preference:</strong>{" "}
                Your browser&apos;s{" "}
                <code className="font-mono text-[12.5px]" style={{ color: "var(--text)" }}>
                  localStorage
                </code>{" "}
                stores only your selected visual theme preference (Dark Bento,
                Swiss Minimal, or Neo-Brutal). This stays on your device and is
                not used to identify or track you.
              </>,
              <>
                <strong style={{ color: "var(--text)" }}>Basic server &amp; aggregate analytics:</strong>{" "}
                Our hosting provider may record standard technical request logs
                (IP address, browser type, requested URL, timestamp) briefly to
                maintain uptime, security, and abuse prevention. If we enable
                privacy-focused aggregate traffic analytics in the future, this
                section will be updated before activation.
              </>,
            ]}
          />
        </LegalSection>

        <LegalSection
          index="06"
          id="retention-security"
          title="Data Retention & Security Practices"
        >
          <p className="m-0">
            Enquiry details from non-converted requests are kept only as long as
            reasonably needed to follow up on your sample demo or support
            future questions. Client project, billing, and invoice records are
            retained for the period required under Indian accounting and tax
            laws.
          </p>
          <p className="m-0">
            We maintain reasonable security practices aligned with industry
            standards, including HTTPS/TLS encryption in transit, role-limited
            access to email and project repositories, and avoiding unnecessary
            duplication of personal records.
          </p>
        </LegalSection>

        <LegalSection
          index="07"
          id="your-rights"
          title="Your Rights & How to Request Deletion"
        >
          <p className="m-0">
            Under India&apos;s DPDP Act, 2023, you may ask us to provide a
            summary of the personal data we hold about you, correct inaccurate
            or outdated details, withdraw consent for future outreach, or
            permanently delete your contact and enquiry data (except records we
            must legally retain for tax, invoicing, or dispute resolution).
          </p>
          <p className="m-0">
            To request data access, correction, or deletion, email{" "}
            <a
              href={`${mailtoHref}?subject=${encodeURIComponent("Data Deletion Request")}`}
              className="legal-inline-link break-all font-mono text-[13px] font-semibold no-underline"
              style={{ color: "var(--accent-bright)" }}
            >
              {site.email}
            </a>{" "}
            with the subject line{" "}
            <strong style={{ color: "var(--text)" }}>
              &ldquo;Data Deletion Request&rdquo;
            </strong>
            , or reach us on{" "}
            <a
              href={telHref}
              className="legal-inline-link font-mono tabular text-[13px] font-semibold no-underline"
              style={{ color: "var(--accent-bright)" }}
            >
              {site.phoneDisplay}
            </a>
            . We may perform a quick ownership check to prevent unauthorized
            requests, aim to complete verified deletions within{" "}
            <strong className="font-mono tabular" style={{ color: "var(--text)" }}>
              7 business days
            </strong>
            , and confirm in writing (within the outer statutory limit of{" "}
            <span className="font-mono tabular" style={{ color: "var(--text)" }}>
              30 days
            </span>
            ).
          </p>
        </LegalSection>

        <LegalSection
          index="08"
          id="grievance-officer"
          title="Grievance Officer"
        >
          <p className="m-0">
            In accordance with the Information Technology Act, 2000 and the
            Digital Personal Data Protection Act, 2023, you may contact our
            designated Grievance Officer directly for any privacy concern,
            correction request, or complaint:
          </p>

          <LegalContactBox
            eyebrow="Grievance Redressal · India"
            heading={`Grievance Officer — ${site.brandName}`}
            note="Acknowledgement within 48 hours of receipt. We aim to resolve verified privacy grievances within 15 days, and no later than the statutory outer timeline of 30 days. Unresolved complaints may be escalated through remedies available under applicable Indian law."
          />
        </LegalSection>

        <LegalSection
          index="09"
          id="policy-updates"
          title="Changes to This Policy"
        >
          <p className="m-0">
            We may update this Privacy Policy periodically to reflect changes in
            our services, tooling, or Indian legal requirements. The revised
            version takes effect immediately upon posting here with an updated
            &ldquo;Last Updated&rdquo; date above.
          </p>
        </LegalSection>
      </LegalDocument>

      <Footer />
    </main>
  );
}
