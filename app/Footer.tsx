import Link from "next/link";
import { MapPin, MessageCircle, Phone, ArrowRight, ArrowUpRight } from "lucide-react";
import { site, phoneDisplay, telHref, waHref, mailtoHref } from "@/config/site";

/* ------------------------------------------------------------------ */
/* Final CTA banner + Corporate Footer                                 */
/* Includes pb-24 so the floating bottom theme dock never overlaps     */
/* the copyright row on mobile or desktop.                             */
/* ------------------------------------------------------------------ */

const FOOTER_WA = waHref(
  "Hi Climbing Management Services — I need a website or custom app this week. Please show me a live sample."
);

const QUICK_LINKS = [
  { label: "Work", href: "/work" },
  { label: "Estimator", href: "/estimator" },
  { label: "Process", href: "/process" },
  { label: "WhatsApp", href: FOOTER_WA, external: true },
  { label: "Call", href: telHref, external: true },
] as const;

const LEGAL_LINKS = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Refund Policy", href: "/refund-policy" },
] as const;

export function Footer() {
  const udyamNumber = site.udyamNumber.trim();
  const gstin = site.gstin.trim();
  const hasRegistrations = Boolean(udyamNumber || gstin);

  return (
    <footer
      id="contact"
      className="relative px-4 pb-24 pt-10 sm:px-5 md:pt-16"
    >
      <style>{`
        footer#contact .cta-wa:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 26px rgb(37 211 102 / 0.48);
        }
        footer#contact .cta-call:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 24px rgb(0 0 0 / 0.42);
        }
        footer#contact .ftr-link { transition: color 160ms ease; }
        footer#contact .ftr-link:hover { color: var(--accent-bright); }
      `}</style>

      <div className="mx-auto max-w-[980px]">
        {/* ---------- CTA banner — dark obsidian metallic showcase ---------- */}
        <div
          className="relative isolate flex flex-col items-start justify-between gap-5 overflow-hidden p-5 sm:p-8 md:flex-row md:items-center md:gap-7 md:p-10"
          style={{
            borderRadius: "var(--radius)",
            background:
              "linear-gradient(180deg, #101218 0%, #0c0e13 42%, #06070a 100%)",
            border: "1px solid rgba(255,255,255,0.10)",
            boxShadow:
              "inset 0 1px 0 rgba(226,232,240,0.26), inset 0 -20px 40px -30px rgba(0,0,0,0.9), 0 26px 56px -30px rgba(0,0,0,0.75)",
          }}
        >
          {/* top-center pure-CSS cobalt light beam (zero GPU blur filter) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-12 left-1/2 -z-10 h-[220px] w-[85%] -translate-x-1/2"
            style={{
              background:
                "radial-gradient(50% 100% at 50% 0%, rgba(56,189,248,0.42), rgba(37,99,235,0.22) 45%, transparent 75%)",
            }}
          />
          {/* fine dot-grid texture */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 opacity-45"
            style={{
              backgroundImage:
                "radial-gradient(rgba(226,232,240,0.12) 1px, transparent 1px)",
              backgroundSize: "16px 16px",
              maskImage: "radial-gradient(70% 80% at 50% 30%, #000, transparent)",
              WebkitMaskImage: "radial-gradient(70% 80% at 50% 30%, #000, transparent)",
            }}
          />

          <div className="relative z-[1] min-w-0 max-w-[540px]">
            <h2
              className="m-0 text-[1.35rem] font-extrabold leading-[1.12] tracking-[-0.03em] sm:text-[1.75rem]"
              style={{
                fontFamily: "var(--font-display), var(--font-sans), system-ui",
                backgroundImage:
                  "linear-gradient(180deg, #f8fafc 0%, #e2e8f0 45%, #94a3b8 100%)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
                WebkitTextFillColor: "transparent",
              }}
            >
              Need a website or custom app this week?
            </h2>
            <p className="mt-2.5 text-[13.5px] leading-[1.55] text-[#94a3b8] sm:text-[14.5px]">
              Let&apos;s show you a live sample — reply on WhatsApp and get a
              working demo tailored to your business.
            </p>
          </div>

          {/* Buttons */}
          <div className="relative z-[1] flex w-full shrink-0 flex-col gap-2.5 sm:w-auto sm:flex-row sm:items-center">
            <a
              className="cta-wa inline-flex min-h-[46px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-[10px] px-5 py-3 text-[14px] font-extrabold tracking-[-0.01em] text-[#053e1f] no-underline transition-all sm:w-auto"
              href={FOOTER_WA}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: "linear-gradient(135deg, #25d366, #128c7e)",
                boxShadow: "0 8px 20px rgb(37 211 102 / 0.35)",
              }}
            >
              <MessageCircle size={17} aria-hidden="true" />
              WhatsApp
            </a>
            <a
              className="cta-call inline-flex min-h-[46px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-[10px] px-5 py-3 text-[14px] font-bold tracking-[-0.01em] text-[#e2e8f0] no-underline transition-all sm:w-auto"
              href={telHref}
              style={{
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(226,232,240,0.24)",
                boxShadow: "inset 0 1px 0 rgba(255,255,255,0.12)",
              }}
            >
              <Phone size={17} aria-hidden="true" />
              {phoneDisplay}
            </a>
          </div>
        </div>

        {/* ---------- Main footer ---------- */}
        <div
          className="mt-10 grid grid-cols-1 gap-7 pb-7 pt-8 md:mt-12 md:grid-cols-[1.4fr_1fr_1fr] md:gap-6 md:pt-10"
          style={{ borderTop: "var(--border-w) solid var(--border)" }}
        >
          {/* Brand lockup */}
          <div className="min-w-0">
            <div className="flex items-center gap-3">
              <span
                className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden p-1"
                style={{
                  borderRadius: "var(--radius)",
                  background: "var(--card)",
                  border: "var(--border-w) solid var(--border)",
                }}
              >
                <img
                  src={site.logoPath}
                  alt={`${site.brandName} — ${site.subLabel} logo`}
                  width={36}
                  height={36}
                  className="block h-full w-full object-contain"
                />
              </span>
              <div className="min-w-0">
                <div
                  className="text-[14.5px] font-extrabold leading-tight tracking-[-0.01em]"
                  style={{ color: "var(--text)" }}
                >
                  {site.brandName}
                </div>
                <div
                  className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.08em]"
                  style={{ color: "var(--text-muted)" }}
                >
                  {site.subLabel}
                </div>
              </div>
            </div>

            <div
              className="mt-4 inline-flex max-w-[420px] items-center gap-2 text-[13px] leading-[1.5]"
              style={{ color: "var(--text-muted)" }}
            >
              <MapPin
                size={14}
                className="shrink-0"
                style={{ color: "var(--accent-bright)" }}
                aria-hidden="true"
              />
              <span>{site.city} · Serving Businesses <span className="whitespace-nowrap">Pan-India</span></span>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <div
              className="mb-3 font-mono tabular text-[10.5px] font-bold uppercase tracking-[0.12em]"
              style={{ color: "var(--text-muted)" }}
            >
              Quick Links
            </div>
            <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  {"external" in link && link.external ? (
                    <a
                      className="ftr-link inline-flex items-center gap-1.5 text-[13.5px] font-semibold no-underline"
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: "var(--text)" }}
                    >
                      {link.label}
                      <ArrowUpRight
                        size={12}
                        aria-hidden="true"
                        style={{ color: "var(--text-muted)" }}
                      />
                    </a>
                  ) : (
                    <Link
                      className="ftr-link inline-flex items-center gap-1.5 text-[13.5px] font-semibold no-underline"
                      href={link.href}
                      style={{ color: "var(--text)" }}
                    >
                      {link.label}
                      <ArrowRight
                        size={12}
                        aria-hidden="true"
                        style={{ color: "var(--text-muted)" }}
                      />
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Direct contact */}
          <div className="min-w-0">
            <div
              className="mb-3 font-mono tabular text-[10.5px] font-bold uppercase tracking-[0.12em]"
              style={{ color: "var(--text-muted)" }}
            >
              Direct
            </div>
            <div className="flex flex-col gap-2.5">
              <a
                className="ftr-link text-[13.5px] font-semibold no-underline"
                href={FOOTER_WA}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "var(--text)" }}
              >
                WhatsApp: {phoneDisplay}
              </a>
              <a
                className="ftr-link text-[13.5px] font-semibold no-underline"
                href={telHref}
                style={{ color: "var(--text)" }}
              >
                {phoneDisplay}
              </a>
              <a
                className="ftr-link text-[13.5px] font-semibold no-underline [overflow-wrap:anywhere]"
                href={mailtoHref}
                style={{ color: "var(--text)" }}
              >
                {site.email}
              </a>
              <span
                className="font-mono tabular text-[12px] leading-[1.5]"
                style={{ color: "var(--text-muted)" }}
              >
                {site.address}
              </span>
            </div>
          </div>
        </div>

        {/* Legal links + optional statutory registrations (rendered only when set) */}
        <div
          className="flex flex-col gap-3 py-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between"
          style={{ borderTop: "var(--border-w) solid var(--border)" }}
        >
          <nav
            aria-label="Legal"
            className="flex flex-wrap items-center gap-x-5 gap-y-2"
          >
            <span
              className="font-mono text-[10.5px] font-bold uppercase tracking-[0.12em]"
              style={{ color: "var(--text-muted)" }}
            >
              Legal
            </span>
            {LEGAL_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="ftr-link text-[12.5px] font-semibold no-underline"
                style={{ color: "var(--text)" }}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {hasRegistrations ? (
            <div
              className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono tabular text-[11px]"
              style={{ color: "var(--text-muted)" }}
            >
              {udyamNumber ? <span>Udyam Reg.: {udyamNumber}</span> : null}
              {gstin ? <span>GSTIN: {gstin}</span> : null}
            </div>
          ) : null}
        </div>

        {/* Copyright */}
        <div
          className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 pt-4"
          style={{ borderTop: "var(--border-w) solid var(--border)" }}
        >
          <span
            className="font-mono tabular text-[11px]"
            style={{ color: "var(--text-muted)" }}
          >
            © 2026 {site.brandName}. All rights reserved.
          </span>
          <span
            className="font-mono tabular text-[11px] tracking-[0.06em]"
            style={{ color: "var(--text-muted)" }}
          >
            BUILT IN NAGPUR · MADE IN INDIA
          </span>
        </div>
      </div>
    </footer>
  );
}
