"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { LayoutGroup, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Building2,
  Stethoscope,
  Dumbbell,
} from "lucide-react";

const TAB_SPRING = { type: "spring", stiffness: 420, damping: 32 } as const;

/* ------------------------------------------------------------------ */
/* Shared device chrome                                                */
/* ------------------------------------------------------------------ */

function BrowserChrome({ url }: { url: string }) {
  return (
    <div
      className="flex items-center gap-2 px-2.5 py-2"
      style={{ borderBottom: "var(--border-w) solid var(--border)" }}
    >
      <div className="flex shrink-0 gap-1">
        <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#fb7185]" />
        <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#fbbf24]" />
        <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#34d399]" />
      </div>
      <div
        className="min-w-0 flex-1 truncate rounded-md px-2.5 py-1 font-mono text-[10px] tracking-[0.01em]"
        style={{
          background: "var(--card-2)",
          color: "var(--text-muted)",
        }}
      >
        {url}
      </div>
    </div>
  );
}

/**
 * Clean landscape device frame wrapping real project screenshots.
 * Renders at the image's natural aspect ratio (`w-full h-auto`) so
 * nothing ever clips or distorts on 360px–430px mobile viewports.
 */
export function DeviceFrame({
  src,
  alt,
  url,
  width,
  height,
  glow = false,
  label,
}: {
  src: string;
  alt: string;
  url: string;
  width: number;
  height: number;
  glow?: boolean;
  label?: string;
}) {
  return (
    <div
      className="relative w-full overflow-hidden"
      style={{
        borderRadius: "var(--radius)",
        border: "var(--border-w) solid var(--border)",
        background: "var(--card-2)",
        boxShadow: glow
          ? "0 0 0 1px rgb(56 189 248 / 0.16), 0 16px 40px -16px rgb(37 99 235 / 0.38), var(--shadow)"
          : "var(--shadow)",
      }}
    >
      <BrowserChrome url={url} />
      <div className="relative w-full" style={{ background: "var(--card)" }}>
        {label ? (
          <div
            className="pointer-events-none absolute left-2 top-2 z-[2] rounded px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-[0.08em] text-white"
            style={{ background: "rgb(9 9 11 / 0.78)" }}
          >
            {label}
          </div>
        ) : null}
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes="(max-width: 767px) 100vw, 520px"
          loading="lazy"
          className="block h-auto w-full"
        />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Editorial photography with designed gradient fallback               */
/* ------------------------------------------------------------------ */

const UNSPLASH = {
  dental: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=1200&q=80",
  realEstate: "https://images.unsplash.com/photo-1515263487990-61b07816b324?auto=format&fit=crop&w=1200&q=80",
  academy: "https://images.unsplash.com/photo-1606761568499-6d2451b23c66?auto=format&fit=crop&w=1200&q=80",
} as const;

function EditorialImg({
  src,
  alt,
  label,
  fallbackFrom = "linear-gradient(135deg, #1e3a8a, #2563eb 55%, #38bdf8)",
}: {
  src: string;
  alt: string;
  label: string;
  fallbackFrom?: string;
}) {
  const [failed, setFailed] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth === 0) {
      setFailed(true);
    }
  }, [src]);

  if (failed) {
    return (
      <div
        aria-hidden="true"
        className="absolute inset-0 grid place-items-center"
        style={{ background: fallbackFrom }}
      >
        <span
          className="rounded px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em]"
          style={{
            color: "rgba(255,255,255,0.9)",
            background: "rgba(9,10,15,0.34)",
          }}
        >
          {label}
        </span>
      </div>
    );
  }
  return (
    <img
      ref={imgRef}
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className="absolute inset-0 block h-full w-full object-cover object-center"
    />
  );
}

/* ------------------------------------------------------------------ */
/* 0 — Aarogya flagship healthcare preview                             */
/* ------------------------------------------------------------------ */

export function AarogyaPreview() {
  return (
    <div
      className="w-full overflow-hidden"
      style={{
        borderRadius: "var(--radius)",
        border: "var(--border-w) solid var(--border)",
        background: "var(--card)",
        boxShadow:
          "0 0 0 1px rgb(56 189 248 / 0.16), 0 16px 40px -16px rgb(37 99 235 / 0.38)",
        opacity: 0,
        animation: "fade-in 420ms ease forwards",
      }}
    >
      {/* hero — editorial dental photo with designed gradient fallback */}
      <div
        className="relative aspect-[16/9] w-full sm:aspect-[16/7]"
        style={{ background: "var(--card-2)" }}
      >
        <EditorialImg
          src={UNSPLASH.dental}
          alt="Aarogya Dental & Implant Studio clinic platform preview with 3-language rate card and WhatsApp booking for Nagpur clinics"
          label="Aarogya Dental"
          fallbackFrom="linear-gradient(135deg, #0c4a6e, #0e7490 55%, #38bdf8)"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(6,7,10,0.08) 28%, rgba(6,7,10,0.84) 100%)",
          }}
        />
        <div
          className="absolute left-2.5 top-2.5 inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-white"
          style={{
            background: "rgba(9,10,15,0.78)",
            border: "1px solid rgba(255,255,255,0.18)",
          }}
        >
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full"
            style={{ background: "var(--live)" }}
          />
          <span className="font-mono tabular text-[9px] font-bold tracking-[0.04em]">
            Live · clinic.softwarepro.online
          </span>
        </div>
        <div className="absolute bottom-2.5 left-3 right-3 text-white">
          <div
            className="font-mono text-[9px] font-bold uppercase tracking-[0.12em]"
            style={{ color: "#7dd3fc" }}
          >
            Healthcare SaaS Demo
          </div>
          <div className="mt-0.5 text-[14px] font-extrabold leading-tight tracking-[-0.01em] sm:text-[15px]">
            3-Language Rate Card · 0% EMI · WhatsApp Booking
          </div>
        </div>
      </div>

      {/* sub + live demo CTAs below the photo */}
      <div
        className="flex flex-col gap-2.5 p-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:p-4"
      >
        <div
          className="text-[12px] leading-[1.45] sm:text-[12.5px]"
          style={{ color: "var(--text-muted)" }}
        >
          Synced /admin console, live queue display, and printable QR standee
          for Nagpur dental &amp; specialty clinics.
        </div>
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          <a
            href="https://clinic.softwarepro.online"
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="inline-flex min-h-[38px] items-center justify-center gap-1.5 px-3 py-2 text-[11.5px] font-bold no-underline"
            style={{
              borderRadius: "var(--radius-sm)",
              background: "var(--accent)",
              color: "var(--accent-text)",
            }}
          >
            View Live Demo
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>
          <a
            href="https://clinic.softwarepro.online/admin"
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="inline-flex min-h-[38px] items-center justify-center gap-1.5 px-3 py-2 text-[11.5px] font-bold no-underline"
            style={{
              borderRadius: "var(--radius-sm)",
              background: "var(--card-2)",
              color: "var(--text)",
              border: "var(--border-w) solid var(--border)",
            }}
          >
            Explore Admin Panel
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 1 — SahiLimit featured preview                                      */
/* ------------------------------------------------------------------ */

export function SahiLimitPreview() {
  return (
    <div className="w-full" style={{ opacity: 0, animation: "fade-in 420ms ease forwards" }}>
      <DeviceFrame
        src="/projects/sahilimit-browser.png"
        alt="SahiLimit credit-card advisory platform showing live bank partner pre-eligibility interface in a browser"
        url="sahilimit.app/partners"
        width={1345}
        height={591}
        glow
        label="Live · Web"
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Local Business tab-switcher previews                                */
/* ------------------------------------------------------------------ */

export type LocalTab = "dental" | "realestate" | "coaching";

const LOCAL_CONTENT: Record<
  LocalTab,
  {
    eyebrow: string;
    title: string;
    sub: string;
    cta: string;
    chip: string;
    chipIcon: "clock" | "shield" | "star";
    img: string;
    alt: string;
    label: string;
    accent: string;
  }
> = {
  dental: {
    eyebrow: "Dental Clinic",
    title: "Smile Studio — Book a Slot",
    sub: "Same-day appointments, transparent pricing, and WhatsApp reminders for Nagpur families.",
    cta: "Book Appointment",
    chip: "Open till 9 PM",
    chipIcon: "clock",
    img: UNSPLASH.dental,
    alt: "Smile Studio dental clinic lead-generation website preview with appointment booking for Nagpur patients",
    label: "Dental Interior",
    accent: "#0ea5e9",
  },
  realestate: {
    eyebrow: "Real Estate",
    title: "Koradi Heights — 2/3 BHK",
    sub: "RERA-registered project. Enquire for the latest floor plans and RERA file.",
    cta: "Request Floor Plan",
    chip: "RERA · MahaRERA-817",
    chipIcon: "shield",
    img: UNSPLASH.realEstate,
    alt: "Koradi Heights Nagpur real estate website preview showcasing RERA-registered 2 and 3 BHK flats",
    label: "Architecture",
    accent: "#6366f1",
  },
  coaching: {
    eyebrow: "Coaching / Lawn",
    title: "FitZone — Strength Camp",
    sub: "Small-group strength & turf training. First session free for new members.",
    cta: "Claim Free Session",
    chip: "First session free",
    chipIcon: "star",
    img: UNSPLASH.academy,
    alt: "FitZone coaching academy and turf training lead-generation website demo preview",
    label: "Academy",
    accent: "#10b981",
  },
};

const CHIP_ICON = {
  clock: Stethoscope,
  shield: Building2,
  star: Dumbbell,
} as const;

export function LocalPreview({ tab }: { tab: LocalTab }) {
  const c = LOCAL_CONTENT[tab];
  const ChipIcon = CHIP_ICON[c.chipIcon];
  return (
    <div
      key={tab}
      className="w-full overflow-hidden"
      style={{
        borderRadius: "var(--radius)",
        border: "var(--border-w) solid var(--border)",
        background: "var(--card)",
        opacity: 0,
        animation: "fade-in 360ms ease forwards",
      }}
    >
      {/* hero — photo with gradient overlay (zero backdrop-blur for 60fps scroll) */}
      <div
        className="relative aspect-[16/9] w-full sm:aspect-[16/7]"
        style={{ background: "var(--card-2)" }}
      >
        <EditorialImg src={c.img} alt={c.alt} label={c.label} />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(6,7,10,0.08) 28%, rgba(6,7,10,0.84) 100%)",
          }}
        />
        <div
          className="absolute left-2.5 top-2.5 inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-white"
          style={{
            background: "rgba(9,10,15,0.78)",
            border: "1px solid rgba(255,255,255,0.18)",
          }}
        >
          <ChipIcon size={12} aria-hidden="true" style={{ color: c.accent }} />
          <span className="font-mono tabular text-[9px] font-bold tracking-[0.04em]">
            {c.chip}
          </span>
        </div>
        <div className="absolute bottom-2.5 left-3 right-3 text-white">
          <div
            className="font-mono text-[9px] font-bold uppercase tracking-[0.12em]"
            style={{ color: c.accent, filter: "brightness(1.35)" }}
          >
            {c.eyebrow}
          </div>
          <div className="mt-0.5 text-[14px] font-extrabold leading-tight tracking-[-0.01em] sm:text-[15px]">
            {c.title}
          </div>
        </div>
      </div>

      {/* sub + CTA below the photo */}
      <div className="flex flex-col gap-2.5 p-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:p-4">
        <div
          className="text-[12px] leading-[1.45] sm:text-[12.5px]"
          style={{ color: "var(--text-muted)" }}
        >
          {c.sub}
        </div>
        <span
          className="inline-flex min-h-[38px] shrink-0 items-center justify-center gap-1.5 px-3.5 py-2 text-[11.5px] font-bold"
          style={{
            borderRadius: "var(--radius-sm)",
            background: "var(--accent)",
            color: "var(--accent-text)",
          }}
        >
          {c.cta}
          <ArrowUpRight size={13} aria-hidden="true" />
        </span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* UseLo toggle — two real screenshots at natural aspect ratios        */
/* ------------------------------------------------------------------ */

export function UseLoPreview() {
  const [view, setView] = useState<"market" | "khata">("market");
  const prefersReducedMotion = useReducedMotion();
  const active = view === "market";
  return (
    <div
      className="flex w-full min-w-0 flex-col gap-2.5"
      style={{ opacity: 0, animation: "fade-in 420ms ease forwards" }}
    >
      <LayoutGroup id="portfolio-uselo-tabs">
        <div
          role="tablist"
          aria-label="UseLo preview states"
          className="inline-flex max-w-full flex-wrap items-center gap-1 self-start p-1"
          style={{
            borderRadius: "var(--radius-sm)",
            background: "var(--card-2)",
            border: "var(--border-w) solid var(--border)",
          }}
        >
          {(
            [
              { id: "market", label: "Marketplace" },
              { id: "khata", label: "OwnerKhata" },
            ] as const
          ).map((t) => {
            const selected = view === t.id;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={(e) => {
                  e.stopPropagation();
                  setView(t.id);
                }}
                className="relative min-h-[32px] cursor-pointer whitespace-nowrap border-0 bg-transparent px-3 py-1 text-[11px] font-bold transition-colors"
                style={{
                  borderRadius: "var(--radius-sm)",
                  color: selected ? "var(--accent-text)" : "var(--text-muted)",
                }}
              >
                {selected ? (
                  <motion.span
                    layoutId="cms-portfolio-uselo-tab"
                    transition={prefersReducedMotion ? { duration: 0 } : TAB_SPRING}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      borderRadius: "var(--radius-sm)",
                      background: "var(--accent)",
                    }}
                  />
                ) : null}
                <span className="relative z-10">{t.label}</span>
              </button>
            );
          })}
        </div>
      </LayoutGroup>

      <div className="w-full">
        {active ? (
          <DeviceFrame
            src="/projects/uselo-browser.png"
            alt="UseLo Marketplace customer storefront web app for local shop rentals"
            url="uselo.in/shop/ankit-shop"
            width={1338}
            height={578}
            label="Marketplace"
          />
        ) : (
          <DeviceFrame
            src="/projects/uselo-khata.png"
            alt="UseLo OwnerKhata owner dashboard for tracking rental orders, deposits, and WhatsApp bills"
            url="uselo.in/owner-khata"
            width={1345}
            height={575}
            label="OwnerKhata"
          />
        )}
      </div>
    </div>
  );
}
