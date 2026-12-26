import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft, FileText, Mail, MapPin, Phone } from "lucide-react";
import { mailtoHref, site, telHref } from "@/config/site";

/* ------------------------------------------------------------------ */
/* Shared theme-aware editorial layout for /privacy, /terms, and       */
/* /refund-policy. Pure Server Component — zero client JS required.    */
/* Uses existing CSS custom properties so dark-bento, swiss-minimal,   */
/* and neo-brutal stay native with sharp borders and clean contrast.   */
/* ------------------------------------------------------------------ */

export type LegalRouteKey = "privacy" | "terms" | "refund";

export interface LegalSummaryItem {
  label: string;
  value: string;
  detail: string;
}

export interface LegalMetaItem {
  label: string;
  value: string;
}

const LEGAL_NAV: readonly {
  key: LegalRouteKey;
  label: string;
  href: string;
}[] = [
  { key: "privacy", label: "Privacy Policy", href: "/privacy" },
  { key: "terms", label: "Terms & Conditions", href: "/terms" },
  { key: "refund", label: "Refund Policy", href: "/refund-policy" },
];

export const LEGAL_LAST_UPDATED = "25 December 2026";

export function siteDomainLabel(): string {
  return site.baseUrl.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

interface LegalDocumentProps {
  active: LegalRouteKey;
  eyebrow: string;
  title: string;
  highlight: string;
  lead: string;
  meta: readonly LegalMetaItem[];
  summary: readonly LegalSummaryItem[];
  children: ReactNode;
}

export function LegalDocument({
  active,
  eyebrow,
  title,
  highlight,
  lead,
  meta,
  summary,
  children,
}: LegalDocumentProps) {
  return (
    <article className="relative px-4 pb-6 pt-7 sm:px-5 md:pb-8 md:pt-11">
      <style>{`
        .legal-back,
        .legal-tab,
        .legal-inline-link {
          transition: color 160ms ease, border-color 160ms ease, background-color 160ms ease, box-shadow 160ms ease;
        }
        .legal-back:hover,
        .legal-inline-link:hover {
          color: var(--accent-bright);
        }
        .legal-tab[data-active="false"]:hover {
          border-color: color-mix(in srgb, var(--accent) 45%, var(--border));
          color: var(--text);
        }
        body[data-theme="neo-brutal"] .legal-tab[data-active="false"]:hover {
          border-color: var(--border);
          background: var(--card-2);
        }
        .legal-back:focus-visible,
        .legal-tab:focus-visible,
        .legal-inline-link:focus-visible {
          outline: 2px solid var(--accent);
          outline-offset: 2px;
        }
      `}</style>

      <div className="mx-auto max-w-[860px]">
        {/* Top breadcrumb + cross-policy switcher */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <Link
            href="/"
            className="legal-back inline-flex w-fit items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.12em] no-underline"
            style={{ color: "var(--text-muted)" }}
          >
            <ArrowLeft size={13} strokeWidth={2.25} aria-hidden="true" />
            Back to Home
          </Link>

          <nav
            aria-label="Legal documents"
            className="flex flex-wrap items-center gap-1.5"
          >
            {LEGAL_NAV.map((item) => {
              const isActive = item.key === active;
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  data-active={isActive ? "true" : "false"}
                  aria-current={isActive ? "page" : undefined}
                  className="legal-tab inline-flex min-h-[34px] items-center whitespace-nowrap px-3 py-1.5 font-mono text-[11px] font-semibold tracking-[0.02em] no-underline"
                  style={{
                    borderRadius: "var(--radius-sm)",
                    border:
                      "var(--border-w) solid " +
                      (isActive ? "var(--accent)" : "var(--border)"),
                    background: isActive
                      ? "color-mix(in srgb, var(--accent) 14%, var(--card))"
                      : "var(--card)",
                    color: isActive ? "var(--text)" : "var(--text-muted)",
                    boxShadow: isActive ? "var(--shadow)" : "none",
                  }}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Document header */}
        <header className="mt-7 md:mt-10">
          <div
            className="inline-flex items-center gap-2 font-mono tabular text-[11px] font-bold uppercase tracking-[0.16em]"
            style={{ color: "var(--accent-bright)" }}
          >
            <FileText size={13} strokeWidth={2.2} aria-hidden="true" />
            <span>{eyebrow}</span>
          </div>

          <h1
            className="mt-3 text-[1.9rem] font-bold leading-[1.06] tracking-[-0.035em] sm:text-[2.35rem] md:text-[2.7rem]"
            style={{
              color: "var(--text)",
              fontFamily: "var(--font-display), var(--font-sans), system-ui",
            }}
          >
            {title}{" "}
            <span style={{ color: "var(--accent-bright)" }}>{highlight}</span>
          </h1>

          <p
            className="mt-3.5 max-w-[66ch] text-[14.5px] leading-[1.65] sm:text-[15.5px]"
            style={{ color: "var(--text-muted)" }}
          >
            {lead}
          </p>

          {/* Compact document metadata bar */}
          <dl
            className="m-0 mt-6 grid grid-cols-1 gap-3 py-4 sm:grid-cols-3 sm:gap-4"
            style={{
              borderTop: "var(--border-w) solid var(--border)",
              borderBottom: "var(--border-w) solid var(--border)",
            }}
          >
            {meta.map((entry) => (
              <div key={entry.label} className="min-w-0">
                <dt
                  className="font-mono text-[10px] font-bold uppercase tracking-[0.12em]"
                  style={{ color: "var(--text-muted)" }}
                >
                  {entry.label}
                </dt>
                <dd
                  className="m-0 mt-1 break-words font-mono tabular text-[12px] font-semibold"
                  style={{ color: "var(--text)" }}
                >
                  {entry.value}
                </dd>
              </div>
            ))}
          </dl>
        </header>

        {/* At-a-glance summary strip */}
        <section
          aria-label="Policy summary"
          className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3 md:mt-7"
        >
          {summary.map((card) => (
            <div
              key={card.label}
              className="flex min-w-0 flex-col gap-1 p-4"
              style={{
                borderRadius: "var(--radius)",
                border: "var(--border-w) solid var(--border)",
                background: "var(--card)",
                boxShadow: "var(--shadow)",
              }}
            >
              <span
                className="font-mono text-[10px] font-bold uppercase tracking-[0.12em]"
                style={{ color: "var(--text-muted)" }}
              >
                {card.label}
              </span>
              <span
                className="font-mono tabular text-[17px] font-bold tracking-[-0.02em]"
                style={{ color: "var(--accent-bright)" }}
              >
                {card.value}
              </span>
              <span
                className="text-[12.5px] leading-[1.45]"
                style={{ color: "var(--text-muted)" }}
              >
                {card.detail}
              </span>
            </div>
          ))}
        </section>

        {/* Main document surface */}
        <div
          className="mt-6 px-4 sm:px-7 md:mt-8 md:px-9"
          style={{
            borderRadius: "var(--radius)",
            border: "var(--border-w) solid var(--border)",
            background: "var(--card)",
            boxShadow: "var(--shadow)",
          }}
        >
          {children}
        </div>
      </div>
    </article>
  );
}

interface LegalSectionProps {
  index: string;
  id: string;
  title: string;
  isFirst?: boolean;
  children: ReactNode;
}

export function LegalSection({
  index,
  id,
  title,
  isFirst = false,
  children,
}: LegalSectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="py-6 sm:py-7 md:py-8"
      style={
        isFirst ? undefined : { borderTop: "var(--border-w) solid var(--border)" }
      }
    >
      <div className="grid grid-cols-1 gap-3 md:grid-cols-[56px_minmax(0,1fr)] md:gap-4">
        <div
          aria-hidden="true"
          className="font-mono tabular text-[12px] font-bold tracking-[0.08em] md:pt-[5px]"
          style={{ color: "var(--accent-bright)" }}
        >
          {index}
        </div>

        <div className="min-w-0">
          <h2
            id={`${id}-heading`}
            className="m-0 text-[1.15rem] font-bold leading-[1.25] tracking-[-0.02em] sm:text-[1.28rem]"
            style={{
              color: "var(--text)",
              fontFamily: "var(--font-display), var(--font-sans), system-ui",
            }}
          >
            {title}
          </h2>
          <div
            className="mt-3 max-w-[68ch] space-y-3 text-[14px] leading-[1.7] sm:text-[14.5px]"
            style={{ color: "var(--text-muted)" }}
          >
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}

interface LegalListProps {
  items: readonly ReactNode[];
}

export function LegalList({ items }: LegalListProps) {
  return (
    <ul className="m-0 list-none space-y-2.5 p-0">
      {items.map((item, idx) => (
        <li key={idx} className="flex items-start gap-2.5">
          <span
            aria-hidden="true"
            className="mt-[10px] h-1.5 w-1.5 shrink-0"
            style={{
              borderRadius: "var(--radius-sm)",
              background: "var(--accent-bright)",
            }}
          />
          <span className="min-w-0">{item}</span>
        </li>
      ))}
    </ul>
  );
}

interface LegalContactBoxProps {
  eyebrow: string;
  heading: string;
  note?: string;
}

export function LegalContactBox({
  eyebrow,
  heading,
  note,
}: LegalContactBoxProps) {
  return (
    <div
      className="mt-4 p-4 sm:p-5"
      style={{
        borderRadius: "var(--radius-sm)",
        border: "var(--border-w) solid color-mix(in srgb, var(--accent) 45%, var(--border))",
        background: "var(--card-2)",
      }}
    >
      <div
        className="font-mono text-[10px] font-bold uppercase tracking-[0.14em]"
        style={{ color: "var(--accent-bright)" }}
      >
        {eyebrow}
      </div>
      <div
        className="mt-1.5 text-[15px] font-bold tracking-[-0.01em]"
        style={{
          color: "var(--text)",
          fontFamily: "var(--font-display), var(--font-sans), system-ui",
        }}
      >
        {heading}
      </div>

      <dl className="m-0 mt-3.5 space-y-2.5 text-[13.5px] leading-[1.55]">
        <div className="flex items-start gap-2.5">
          <MapPin
            size={15}
            className="mt-0.5 shrink-0"
            style={{ color: "var(--accent-bright)" }}
            aria-hidden="true"
          />
          <div className="min-w-0">
            <dt className="sr-only">Office Address</dt>
            <dd className="m-0" style={{ color: "var(--text)" }}>
              {site.address}
            </dd>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <Phone
            size={15}
            className="shrink-0"
            style={{ color: "var(--accent-bright)" }}
            aria-hidden="true"
          />
          <div className="min-w-0">
            <dt className="sr-only">Phone</dt>
            <dd className="m-0">
              <a
                href={telHref}
                className="legal-inline-link font-mono tabular text-[13px] font-semibold no-underline"
                style={{ color: "var(--text)" }}
              >
                {site.phoneDisplay}
              </a>
            </dd>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <Mail
            size={15}
            className="shrink-0"
            style={{ color: "var(--accent-bright)" }}
            aria-hidden="true"
          />
          <div className="min-w-0">
            <dt className="sr-only">Email</dt>
            <dd className="m-0 break-all">
              <a
                href={mailtoHref}
                className="legal-inline-link font-mono text-[13px] font-semibold no-underline"
                style={{ color: "var(--text)" }}
              >
                {site.email}
              </a>
            </dd>
          </div>
        </div>
      </dl>

      {note ? (
        <p
          className="m-0 mt-3.5 pt-3 text-[12.5px] leading-[1.55]"
          style={{
            color: "var(--text-muted)",
            borderTop: "var(--border-w) solid var(--border)",
          }}
        >
          {note}
        </p>
      ) : null}
    </div>
  );
}
