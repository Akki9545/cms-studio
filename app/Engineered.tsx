"use client";

import { Check, MessageCircle, Zap, Code2, GitBranch, Sparkles } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import { useThemeVibe, type ThemeId } from "./theme-vibe";
import SpotlightCard from "@/components/SpotlightCard";

/* ------------------------------------------------------------------ */
/* Card chrome: mouse-tracking cobalt SpotlightCard on dark-bento,    */
/* crisp themed card on swiss-minimal and neo-brutal.                  */
/* ------------------------------------------------------------------ */

function GlowCard({
  theme,
  children,
}: {
  theme: ThemeId;
  children: ReactNode;
}) {
  if (theme === "dark-bento") {
    return (
      <SpotlightCard
        theme="dark"
        spotlightColor="#38bdf8"
        intensity={0.22}
        borderGlow={0.75}
        proximity={140}
        flare
        className="h-full w-full p-4 md:p-6"
        style={
          {
            borderRadius: "var(--radius)",
            "--spotlight-card-surface": "#0e1015",
            "--spotlight-card-shadow": "0 24px 48px -24px rgba(0,0,0,0.7)",
          } as CSSProperties
        }
      >
        {children}
      </SpotlightCard>
    );
  }

  const brutal = theme === "neo-brutal";
  return (
    <div
      className="h-full w-full p-4 md:p-6"
      style={{
        borderRadius: brutal ? 2 : "var(--radius)",
        border: brutal ? "2px solid #09090b" : "1px solid var(--border)",
        background: brutal ? "#fffdf5" : "var(--card)",
        boxShadow: brutal ? "4px 4px 0 #09090b" : "var(--shadow)",
      }}
    >
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Card 1 — Sub-Second Mobile Speed (Lighthouse 99 gauge)              */
/* ------------------------------------------------------------------ */

function LighthouseGauge({ dark }: { dark: boolean }) {
  const r = 48;
  const stroke = 9;
  const c = 2 * Math.PI * r;
  const pct = 0.99;
  const offset = c * (1 - pct);

  return (
    <div className="relative mx-auto h-[116px] w-[116px] md:h-[128px] md:w-[128px]">
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 120 120"
        aria-hidden="true"
        style={{ transform: "rotate(-90deg)" }}
      >
        <circle
          cx={60}
          cy={60}
          r={r}
          fill="none"
          stroke="var(--border)"
          strokeWidth={stroke}
        />
        <circle
          cx={60}
          cy={60}
          r={r}
          fill="none"
          stroke="url(#lh-grad)"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
          style={dark ? { filter: "drop-shadow(0 0 6px rgba(56,189,248,0.45))" } : undefined}
        />
        <defs>
          <linearGradient id="lh-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#2563eb" />
            <stop offset="100%" stopColor="#38bdf8" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span
          className="font-mono tabular text-[30px] font-extrabold leading-none tracking-[-0.03em] md:text-[34px]"
          style={{ color: "var(--text)" }}
        >
          99
        </span>
        <span
          className="mt-1 font-mono text-[9.5px] uppercase tracking-[0.08em]"
          style={{ color: "var(--text-muted)" }}
        >
          Lighthouse
        </span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Card 2 — Direct WhatsApp Lead Flow                                  */
/* ------------------------------------------------------------------ */

function LeadFlow({ brutal }: { brutal: boolean }) {
  return (
    <div className="flex flex-col gap-2.5">
      <div className="flex flex-col gap-2">
        <div
          className="max-w-[90%] self-start px-3 py-2 text-[12px] leading-[1.4]"
          style={{
            borderRadius: brutal ? 2 : "4px 14px 14px 14px",
            background: "var(--card-2)",
            border: "var(--border-w) solid var(--border)",
            color: "var(--text)",
          }}
        >
          New enquiry — &ldquo;Need a clinic site this week&rdquo;
        </div>
        <div
          className="flex max-w-[90%] items-center gap-1.5 self-end px-3 py-2 text-[12px] font-semibold leading-[1.4]"
          style={{
            borderRadius: brutal ? 2 : "14px 4px 14px 14px",
            background: brutal ? "#bef264" : "linear-gradient(135deg, #2563eb, #38bdf8)",
            border: brutal ? "2px solid #09090b" : "none",
            color: brutal ? "#09090b" : "#ffffff",
          }}
        >
          <Check size={13} aria-hidden="true" className="shrink-0" />
          Live sample demo sent
        </div>
      </div>

      <div
        className="mt-auto flex items-center gap-2 px-3 py-2"
        style={{
          borderRadius: brutal ? 2 : 10,
          background: "color-mix(in srgb, var(--live) 14%, transparent)",
          border:
            "var(--border-w) solid color-mix(in srgb, var(--live) 36%, transparent)",
        }}
      >
        <span
          aria-hidden="true"
          className="relative h-2 w-2 shrink-0 rounded-full"
          style={{ background: "var(--live)" }}
        >
          <span
            className="absolute -inset-[3px] rounded-full"
            style={{
              border: "1.5px solid var(--live)",
              animation: "eng-pulse 1.8s ease-out infinite",
            }}
          />
        </span>
        <span
          className="font-mono tabular text-[10.5px] tracking-[0.03em]"
          style={{ color: "var(--text)" }}
        >
          Routed to WhatsApp · &lt; 2 min
        </span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Card 3 — 100% Custom Code Ownership                                 */
/* ------------------------------------------------------------------ */

const OWNERSHIP_STACK = ["Next.js", "Flutter", "Firebase", "Tailwind", "TypeScript"];

function OwnershipStrip({ brutal }: { brutal: boolean }) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap gap-1.5">
        {OWNERSHIP_STACK.map((t) => (
          <span
            key={t}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 font-mono tabular text-[11px] font-semibold tracking-[0.02em]"
            style={{
              borderRadius: brutal ? 2 : 8,
              color: "var(--text)",
              background: "var(--card-2)",
              border: "var(--border-w) solid var(--border)",
            }}
          >
            <Code2 size={12} aria-hidden="true" className="shrink-0 opacity-75" />
            {t}
          </span>
        ))}
      </div>
      <div
        className="mt-auto flex items-start gap-2 text-[12px] leading-[1.5]"
        style={{ color: "var(--text-muted)" }}
      >
        <GitBranch
          size={14}
          aria-hidden="true"
          className="mt-0.5 shrink-0"
          style={{ color: "var(--accent-bright)" }}
        />
        <span>You own every line — no bloated WordPress templates.</span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Shared card header                                                  */
/* ------------------------------------------------------------------ */

function CardHead({
  icon: Icon,
  title,
  sub,
  brutal,
}: {
  icon: typeof Zap;
  title: string;
  sub: string;
  brutal: boolean;
}) {
  return (
    <div>
      <div className="flex items-center gap-2.5">
        <span
          className="grid h-8 w-8 shrink-0 place-items-center md:h-9 md:w-9"
          style={{
            borderRadius: brutal ? 2 : 9,
            background: "color-mix(in srgb, var(--accent) 16%, transparent)",
            border: "var(--border-w) solid color-mix(in srgb, var(--accent) 34%, transparent)",
            color: "var(--accent-bright)",
          }}
        >
          <Icon size={16} aria-hidden="true" />
        </span>
        <h3
          className="text-[15px] font-extrabold leading-snug tracking-[-0.015em]"
          style={{
            color: "var(--text)",
            fontFamily: "var(--font-display), var(--font-sans), system-ui",
          }}
        >
          {title}
        </h3>
      </div>
      <p
        className="mt-2 text-[12.5px] leading-[1.55]"
        style={{ color: "var(--text-muted)" }}
      >
        {sub}
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */

export function Engineered() {
  const { theme } = useThemeVibe();
  const dark = theme === "dark-bento";
  const brutal = theme === "neo-brutal";

  const CARDS = [
    {
      icon: Zap,
      title: "Sub-Second Mobile Speed",
      sub: "Every build ships Lighthouse 90+, tuned for Indian 4G/5G mobile networks — not just desktop.",
      body: <LighthouseGauge dark={dark} />,
    },
    {
      icon: MessageCircle,
      title: "Direct WhatsApp Lead Flow",
      sub: "Enquiries route straight to your inbox — no broken forms, no lost leads.",
      body: <LeadFlow brutal={brutal} />,
    },
    {
      icon: Sparkles,
      title: "100% Custom Code Ownership",
      sub: "Clean, hand-written code you own outright — forever.",
      body: <OwnershipStrip brutal={brutal} />,
    },
  ];

  return (
    <section
      id="upgrade"
      className="relative px-4 py-10 sm:px-5 md:py-16"
    >
      <style>{`
        @keyframes eng-pulse {
          0% { transform: scale(0.6); opacity: 0.9; }
          70%, 100% { transform: scale(1.8); opacity: 0; }
        }
      `}</style>

      {/* Section header */}
      <div className="mx-auto mb-6 max-w-[980px] text-center md:mb-8">
        <div
          className="font-mono tabular text-[11px] font-bold uppercase tracking-[0.16em]"
          style={{ color: "var(--accent-bright)" }}
        >
          WHY US / BUILT DIFFERENT
        </div>
        <h2
          className="mt-2.5 text-[1.5rem] font-extrabold leading-[1.1] tracking-[-0.025em] md:text-[2.125rem]"
          style={{
            color: "var(--text)",
            fontFamily: "var(--font-display), var(--font-sans), system-ui",
          }}
        >
          Built Different — Engineered for Speed &amp; Conversions
        </h2>
        <p
          className="mx-auto mt-2.5 max-w-[540px] text-[13.5px] leading-[1.6] md:text-[14px]"
          style={{ color: "var(--text-muted)" }}
        >
          We don&apos;t ship brochure sites. Every build is optimized for mobile speed,
          instant lead capture, and code you fully own.
        </p>
      </div>

      {/* 1 col on mobile, 2 on tablet, 3 on desktop */}
      <div className="mx-auto grid max-w-[980px] grid-cols-1 gap-3.5 md:grid-cols-2 lg:grid-cols-3">
        {CARDS.map((card) => (
          <div key={card.title} className="flex min-w-0">
            <GlowCard theme={theme}>
              <div className="flex h-full flex-col gap-4">
                <CardHead icon={card.icon} title={card.title} sub={card.sub} brutal={brutal} />
                <div className="flex flex-1 flex-col justify-center">{card.body}</div>
              </div>
            </GlowCard>
          </div>
        ))}
      </div>
    </section>
  );
}
