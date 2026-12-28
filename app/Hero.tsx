"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  Code2,
  IndianRupee,
} from "lucide-react";
import { waHref } from "@/config/site";
import { useThemeVibe, type ThemeId } from "./theme-vibe";
import Aurora from "@/components/Aurora";
import ShinyText from "@/components/ShinyText";
import { MagneticButton } from "@/components/MagneticButton";

/* ------------------------------------------------------------------ */
/* Per-theme architectural chrome                                      */
/* ------------------------------------------------------------------ */

type HeroTheme = {
  pillBg: string;
  pillText: string;
  pillBorder: string;
  pillShadow: string;
  pillRadius: number;
  btnRadius: number;
  primaryBg: string;
  primaryText: string;
  primaryBorder: string;
  primaryShadow: string;
  secondaryBg: string;
  secondaryText: string;
  secondaryBorder: string;
  secondaryHoverBorder: string;
  secondaryShadow: string;
  stripBg: string;
  stripBorderColor: string;
  stripBorderWidth: number;
  stripRadius: number;
  stripShadow: string;
  cellHoverBg: string;
  headerBg: string;
  metricIconColor: string;
  keyColor: string;
  keyShine: string;
  ctaLinkColor: string;
};

const HERO_THEME: Record<ThemeId, HeroTheme> = {
  "dark-bento": {
    pillBg: "rgba(14,16,21,0.82)",
    pillText: "#e2e8f0",
    pillBorder: "1px solid rgba(255,255,255,0.11)",
    pillShadow: "inset 0 1px 0 rgba(255,255,255,0.06)",
    pillRadius: 999,
    btnRadius: 999,
    primaryBg: "linear-gradient(135deg, #2563eb, #38bdf8)",
    primaryText: "#ffffff",
    primaryBorder: "none",
    primaryShadow: "0 10px 28px rgb(37 99 235 / 0.34)",
    secondaryBg: "rgba(255,255,255,0.05)",
    secondaryText: "#f8fafc",
    secondaryBorder: "1px solid rgba(255,255,255,0.14)",
    secondaryHoverBorder: "rgba(56,189,248,0.55)",
    secondaryShadow: "inset 0 1px 0 rgba(255,255,255,0.07)",
    stripBg: "#0b0d12",
    stripBorderColor: "rgba(255,255,255,0.09)",
    stripBorderWidth: 1,
    stripRadius: 10,
    stripShadow:
      "inset 0 1px 0 rgba(255,255,255,0.08), 0 20px 50px -30px rgba(0,0,0,0.85)",
    cellHoverBg: "rgba(255,255,255,0.025)",
    headerBg: "rgba(255,255,255,0.02)",
    metricIconColor: "#60a5fa",
    keyColor: "#e2e8f0",
    keyShine: "#ffffff",
    ctaLinkColor: "#60a5fa",
  },
  "swiss-minimal": {
    pillBg: "#ffffff",
    pillText: "#09090b",
    pillBorder: "1px solid #e2e8f0",
    pillShadow: "none",
    pillRadius: 999,
    btnRadius: 999,
    primaryBg: "#1d4ed8",
    primaryText: "#ffffff",
    primaryBorder: "none",
    primaryShadow: "0 4px 14px rgb(29 78 216 / 0.18)",
    secondaryBg: "#ffffff",
    secondaryText: "#09090b",
    secondaryBorder: "1px solid #e2e8f0",
    secondaryHoverBorder: "#1d4ed8",
    secondaryShadow: "none",
    stripBg: "#ffffff",
    stripBorderColor: "#e2e8f0",
    stripBorderWidth: 1,
    stripRadius: 8,
    stripShadow: "none",
    cellHoverBg: "#f8fafc",
    headerBg: "#fafafa",
    metricIconColor: "#1d4ed8",
    keyColor: "#1d4ed8",
    keyShine: "#60a5fa",
    ctaLinkColor: "#1d4ed8",
  },
  "neo-brutal": {
    pillBg: "#fffdf5",
    pillText: "#09090b",
    pillBorder: "2px solid #09090b",
    pillShadow: "3px 3px 0 #09090b",
    pillRadius: 2,
    btnRadius: 2,
    primaryBg: "#bef264",
    primaryText: "#09090b",
    primaryBorder: "2px solid #09090b",
    primaryShadow: "4px 4px 0 #09090b",
    secondaryBg: "#fffdf5",
    secondaryText: "#09090b",
    secondaryBorder: "2px solid #09090b",
    secondaryHoverBorder: "#09090b",
    secondaryShadow: "4px 4px 0 #09090b",
    stripBg: "#fffdf5",
    stripBorderColor: "#09090b",
    stripBorderWidth: 2,
    stripRadius: 2,
    stripShadow: "4px 4px 0 #09090b",
    cellHoverBg: "#f5f3e9",
    headerBg: "#f5f3e9",
    metricIconColor: "#09090b",
    keyColor: "#09090b",
    keyShine: "#2563eb",
    ctaLinkColor: "#09090b",
  },
};

const STUDIO_SHOWCASES = [
  {
    index: "01",
    category: "Healthcare",
    status: "Live Demo",
    title: "Aarogya Dental & Implant",
    subtitle: "3-Language Clinic Platform + Admin Console",
    src: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=1200&q=80",
    alt: "Aarogya Dental & Implant Studio clinic web platform with 3-language rate card and WhatsApp booking",
    width: 1200,
    height: 533,
    href: "/work",
  },
  {
    index: "02",
    category: "Fintech",
    status: "Web + App",
    title: "SahiLimit",
    subtitle: "Direct Bank Advisory Platform",
    src: "/projects/sahilimit-browser.png",
    alt: "SahiLimit fintech advisory platform web dashboard built by Software Pro",
    width: 1345,
    height: 591,
    href: "/work",
  },
] as const;

const STUDIO_METRICS = [
  {
    label: "5-Day Avg Launch",
    meta: "DELIVERY",
    icon: Clock,
  },
  {
    label: "100% Custom Code",
    meta: "OWNERSHIP",
    icon: Code2,
  },
  {
    label: "Starts at ₹4,999",
    meta: "FIXED SCOPE",
    icon: IndianRupee,
  },
] as const;

/* ------------------------------------------------------------------ */
/* Cell image — next/image for local screenshots, native <img> with    */
/* a designed cobalt-gradient fallback for remote editorial photos     */
/* ------------------------------------------------------------------ */

function HeroCellImage({
  item,
}: {
  item: (typeof STUDIO_SHOWCASES)[number];
}) {
  const [failed, setFailed] = useState(false);
  const isRemote = item.src.startsWith("http");

  if (isRemote && !failed) {
    return (
      <img
        src={item.src}
        alt={item.alt}
        width={item.width}
        height={item.height}
        fetchPriority="high"
        decoding="async"
        onError={() => setFailed(true)}
        className="block h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
      />
    );
  }

  if (isRemote) {
    return (
      <div
        aria-hidden="true"
        className="grid h-full w-full place-items-center"
        style={{
          background: "linear-gradient(135deg, #1e3a8a, #2563eb 55%, #38bdf8)",
        }}
      >
        <span
          className="rounded px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em]"
          style={{ color: "rgba(255,255,255,0.9)", background: "rgba(9,10,15,0.34)" }}
        >
          {item.title}
        </span>
      </div>
    );
  }

  return (
    <Image
      src={item.src}
      alt={item.alt}
      width={item.width}
      height={item.height}
      priority
      sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 394px"
      className="block h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
    />
  );
}

/* Pulsing emerald live dot — reserved strictly for availability. */
function PulsingDot() {
  return (
    <span
      aria-hidden="true"
      className="relative inline-block h-2 w-2 shrink-0 rounded-full"
      style={{ background: "var(--live)" }}
    >
      <span
        className="absolute -inset-[3px] rounded-full"
        style={{
          border: "1.5px solid var(--live)",
          animation: "hero-pulse 2s ease-out infinite",
        }}
      />
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Architectural Editorial Hero                                        */
/* ------------------------------------------------------------------ */

export function Hero() {
  const { theme } = useThemeVibe();
  const t = HERO_THEME[theme];
  const dark = theme === "dark-bento";
  const brutal = theme === "neo-brutal";

  // Keep WebGL Aurora strictly off on mobile and reduced-motion setups.
  const [enableAurora, setEnableAurora] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia(
      "(min-width: 768px) and (prefers-reduced-motion: no-preference)"
    );
    const update = () => setEnableAurora(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const whatsappHref = waHref(
    "Hi Software Pro — I'd like to book a free sample demo."
  );

  const line = `${t.stripBorderWidth}px solid ${t.stripBorderColor}`;
  const hoverBgStyle = t.cellHoverBg;

  return (
    <section
      id="top"
      className="relative isolate overflow-x-clip px-2 pb-8 pt-6 sm:px-3 lg:pb-10 lg:pt-8 xl:pt-10"
    >
      <style>{`
        @keyframes hero-pulse {
          0% { transform: scale(0.6); opacity: 0.9; }
          70%, 100% { transform: scale(1.9); opacity: 0; }
        }
        .hero-showcase-cell:hover {
          background-color: ${hoverBgStyle};
        }
        .hero-cta-primary:hover {
          transform: translateY(-1px);
        }
        .hero-cta-secondary:hover {
          transform: translateY(-1px);
          border-color: ${t.secondaryHoverBorder} !important;
        }
      `}</style>

      {/* --- Ambient architectural backdrop --- */}
      {dark ? (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-30"
            style={{
              background:
                "radial-gradient(65% 48% at 50% 0%, rgba(37,99,235,0.24), rgba(56,189,248,0.08) 48%, transparent 74%)",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 -z-20 h-[420px] opacity-30"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
              backgroundSize: "64px 64px",
              maskImage:
                "radial-gradient(68% 85% at 50% 10%, #000 15%, transparent 100%)",
              WebkitMaskImage:
                "radial-gradient(68% 85% at 50% 10%, #000 15%, transparent 100%)",
            }}
          />
          {enableAurora ? (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-0 right-0 top-0 -z-20 h-[360px] opacity-35"
              style={{
                maskImage:
                  "linear-gradient(180deg, #000 30%, transparent 100%)",
                WebkitMaskImage:
                  "linear-gradient(180deg, #000 30%, transparent 100%)",
              }}
            >
              <Aurora
                colorStops={["#2563EB", "#38BDF8", "#1d4ed8"]}
                height={0.48}
                amplitude={0.85}
                blend={0.5}
                glow={0.45}
                brightness={0.85}
                layers={2}
                direction="top"
                mouseInteraction={false}
                intro
                opacity={0.85}
              />
            </div>
          ) : null}
        </>
      ) : (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -z-30 h-[420px]"
          style={{
            background:
              theme === "swiss-minimal"
                ? "radial-gradient(65% 55% at 50% 0%, rgba(29,78,216,0.05), transparent 68%)"
                : "radial-gradient(rgba(9,9,11,0.07) 1px, transparent 1px)",
            backgroundSize: theme === "neo-brutal" ? "20px 20px" : undefined,
            maskImage:
              theme === "neo-brutal"
                ? "linear-gradient(180deg, #000 35%, transparent 100%)"
                : undefined,
            WebkitMaskImage:
              theme === "neo-brutal"
                ? "linear-gradient(180deg, #000 35%, transparent 100%)"
                : undefined,
          }}
        />
      )}

      {/* --- Container aligned cleanly with sticky Navbar width (1180px) --- */}
      <div className="mx-auto w-full max-w-[1180px]">
        {/* TOP BLOCK — centered editorial headline stack */}
        <div className="px-2 text-center sm:px-4">
          {/* Live Nagpur availability pill */}
          <div
            className="inline-flex max-w-full items-center gap-2 px-3 py-1.5 sm:px-3.5"
            style={{
              borderRadius: t.pillRadius,
              border: t.pillBorder,
              background: t.pillBg,
              boxShadow: t.pillShadow,
            }}
          >
            <PulsingDot />
            <span
              className="font-mono tabular text-[11px] font-medium tracking-[0.02em] sm:text-[12px]"
              style={{ color: t.pillText }}
            >
              Nagpur Based · 2 Project Slots Open
            </span>
          </div>

          {/* Headline — strictly 2 balanced lines on desktop */}
          <h1
            className="mx-auto mt-4 max-w-[1080px] font-display text-4xl font-bold leading-[1.04] tracking-[-0.04em] lg:mt-5 lg:text-5xl xl:text-6xl"
            style={{
              color: "var(--text)",
              fontFamily: "var(--font-display), var(--font-sans), system-ui",
            }}
          >
            Websites &amp; Custom Business Apps
            <br className="hidden md:block" />{" "}
            Built &amp;{" "}
            <ShinyText
              color={t.keyColor}
              shineColor={t.keyShine}
              softness={0.9}
              glow={dark ? 0.35 : 0.18}
              speed={2.6}
              className="whitespace-nowrap"
            >
              Live in 5 Days.
            </ShinyText>
          </h1>

          {/* Concise 1-line subheadline */}
          <p
            className="mx-auto mt-3.5 max-w-[780px] text-[14.5px] leading-[1.55] sm:text-[15.5px] lg:mt-4 lg:text-[16px]"
            style={{ color: "var(--text-muted)" }}
          >
            Fast websites, e-commerce &amp; WhatsApp apps built in Nagpur for
            Indian mobile networks.
          </p>

          {/* Primary + Secondary CTAs */}
          <div className="mt-5 flex flex-col items-center justify-center gap-2.5 sm:flex-row sm:gap-3 lg:mt-6">
            <MagneticButton className="w-full sm:inline-flex sm:w-auto">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-cta-primary inline-flex min-h-[44px] w-full items-center justify-center gap-2 whitespace-nowrap px-5 py-2.5 text-[14px] no-underline transition-transform sm:w-auto sm:px-6 sm:text-[14.5px]"
                style={{
                  borderRadius: t.btnRadius,
                  background: t.primaryBg,
                  color: t.primaryText,
                  fontWeight: brutal ? 800 : 600,
                  letterSpacing: brutal ? "0.01em" : "-0.01em",
                  border: t.primaryBorder,
                  boxShadow: t.primaryShadow,
                }}
              >
                Book Free Sample Demo
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </MagneticButton>

            <Link
              href="/estimator"
              className="hero-cta-secondary inline-flex min-h-[44px] w-full items-center justify-center gap-2 whitespace-nowrap px-5 py-2.5 text-[14px] font-semibold no-underline transition-all sm:w-auto sm:px-6 sm:text-[14.5px]"
              style={{
                borderRadius: t.btnRadius,
                background: t.secondaryBg,
                color: t.secondaryText,
                border: t.secondaryBorder,
                boxShadow: t.secondaryShadow,
              }}
            >
              Open Quote Estimator
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* BOTTOM STRIP — flat, hairline-bordered 3-column Studio Showcase Strip */}
        <div
          className="mt-7 grid grid-cols-1 overflow-hidden md:grid-cols-2 lg:mt-8 lg:grid-cols-3 xl:mt-9"
          style={{
            borderRadius: t.stripRadius,
            border: line,
            background: t.stripBg,
            boxShadow: t.stripShadow,
          }}
        >
          {/* Columns 1 & 2 — flat real screenshot previews linking to /work */}
          {STUDIO_SHOWCASES.map((item, idx) => (
            <Link
              key={item.title}
              href={item.href}
              data-col={idx}
              className="hero-showcase-cell hero-project-col group flex h-full min-w-0 flex-col no-underline transition-colors duration-150"
            >
              <div
                className="flex h-9 shrink-0 items-center justify-between px-4"
                style={{
                  borderBottom: line,
                  background: t.headerBg,
                }}
              >
                <span
                  className="font-mono tabular text-[10px] font-semibold uppercase tracking-[0.12em]"
                  style={{ color: "var(--text-muted)" }}
                >
                  {item.index} / {item.category}
                </span>
                <span
                  className="inline-flex items-center gap-1.5 font-mono text-[9.5px] font-semibold uppercase tracking-[0.1em]"
                  style={{ color: t.ctaLinkColor }}
                >
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ background: "var(--live)" }}
                  />
                  {item.status}
                </span>
              </div>

              {/* Flat screenshot frame at near-native aspect ratio */}
              <div
                className="relative aspect-[2.25/1] w-full shrink-0 overflow-hidden"
                style={{
                  background: "#0c0e13",
                  borderBottom: line,
                }}
              >
                <div className="relative h-full w-full overflow-hidden">
                  <HeroCellImage item={item} />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#0b0d12]/70 via-[#0b0d12]/25 to-transparent"
                  />
                </div>
              </div>

              {/* Bottom caption row */}
              <div className="flex min-h-[64px] shrink-0 items-center justify-between gap-3 px-4 py-3">
                <div className="min-w-0">
                  <div
                    className="truncate font-display text-[15px] font-bold leading-tight tracking-[-0.02em]"
                    style={{ color: "var(--text)" }}
                  >
                    {item.title}
                  </div>
                  <div
                    className="mt-0.5 truncate text-[12px] leading-snug"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {item.subtitle}
                  </div>
                </div>
                <span
                  className="inline-flex shrink-0 items-center gap-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.06em]"
                  style={{ color: t.ctaLinkColor }}
                >
                  Work
                  <ArrowUpRight
                    size={14}
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </span>
              </div>
            </Link>
          ))}

          {/* Column 3 — Studio Metrics + link to /estimator */}
          <div className="hero-showcase-col3 flex min-w-0 flex-col md:col-span-2 lg:col-span-1">
            {/* Matching top micro-header */}
            <div
              className="flex h-9 items-center justify-between px-4"
              style={{
                borderBottom: line,
                background: t.headerBg,
              }}
            >
              <span
                className="font-mono tabular text-[10px] font-semibold uppercase tracking-[0.12em]"
                style={{ color: "var(--text-muted)" }}
              >
                03 / Studio Metrics
              </span>
              <span
                className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.1em]"
                style={{ color: "var(--text-muted)" }}
              >
                Nagpur, IN
              </span>
            </div>

            {/* 3 crisp hairline-divided studio metric rows */}
            <div
              className="grid flex-1 grid-cols-1 md:grid-cols-3 lg:grid-cols-1"
              style={{ borderBottom: line }}
            >
              {STUDIO_METRICS.map((metric, idx) => {
                const Icon = metric.icon;
                const isLast = idx === STUDIO_METRICS.length - 1;
                return (
                  <div
                    key={metric.label}
                    className="hero-metric-row flex items-center justify-between gap-3 px-4 py-3 lg:py-0"
                    data-last={isLast ? "true" : "false"}
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <Icon
                        size={14}
                        aria-hidden="true"
                        className="shrink-0"
                        style={{ color: t.metricIconColor }}
                      />
                      <span
                        className="font-mono tabular text-[13px] font-semibold tracking-[-0.01em] sm:text-[13.5px]"
                        style={{ color: "var(--text)" }}
                      >
                        {metric.label}
                      </span>
                    </div>
                    <span
                      className="shrink-0 font-mono text-[9.5px] font-medium uppercase tracking-[0.1em] md:hidden lg:inline"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {metric.meta}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Matching bottom action bar linking cleanly to /estimator */}
            <Link
              href="/estimator"
              className="hero-showcase-cell group flex min-h-[64px] shrink-0 items-center justify-between gap-3 px-4 py-3 no-underline transition-colors duration-150"
            >
              <div className="min-w-0">
                <div
                  className="truncate font-display text-[15px] font-bold leading-tight tracking-[-0.02em]"
                  style={{ color: "var(--text)" }}
                >
                  Open Quote Estimator
                </div>
                <div
                  className="mt-0.5 truncate text-[12px] leading-snug"
                  style={{ color: "var(--text-muted)" }}
                >
                  Transparent INR scope calculator
                </div>
              </div>
              <span
                className="inline-flex shrink-0 items-center gap-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.06em]"
                style={{ color: t.ctaLinkColor }}
              >
                Estimate
                <ArrowUpRight
                  size={14}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </span>
            </Link>
          </div>
        </div>

        {/* Exact hairline divider matrix across mobile (1-col), tablet (2+1), and desktop (3-col) */}
        <style>{`
          .hero-project-col {
            border-bottom: ${line};
          }
          .hero-metric-row[data-last="false"] {
            border-bottom: ${line};
          }
          @media (min-width: 768px) and (max-width: 1023px) {
            .hero-project-col[data-col="0"] {
              border-right: ${line};
            }
            .hero-metric-row[data-last="false"] {
              border-bottom: none;
              border-right: ${line};
            }
          }
          @media (min-width: 1024px) {
            .hero-project-col {
              border-bottom: none;
              border-right: ${line};
            }
          }
        `}</style>
      </div>
    </section>
  );
}
