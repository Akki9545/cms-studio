"use client";

import { useInView, motion } from "framer-motion";
import { TrendingUp, Gauge, Clock, Shield, BarChart3, Star } from "lucide-react";
import React from "react";
import { useThemeVibe } from "@/app/theme-vibe";

/* ================================================================== */
/*  Gauge: Mobile Speed (99/100)                                      */
/* ================================================================== */

function MobileSpeed({ dark }: { dark: boolean }) {
  const ref = React.useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  const r = 40;
  const sw = 7;
  const c = 2 * Math.PI * r;
  const pct = 0.99;
  const off = c * (1 - pct);

  return (
    <div className="relative mx-auto h-[100px] w-[100px] md:h-[110px] md:w-[110px]">
      <svg
        ref={ref}
        viewBox="0 0 100 100"
        className="h-full w-full"
        aria-hidden="true"
        style={{ transform: "rotate(-90deg)" }}
      >
        <defs>
          <linearGradient id="sp-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#38BDF8" />
          </linearGradient>
          <filter id="sp-glow">
            <feGaussianBlur stdDeviation="2.5" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <circle cx={50} cy={50} r={r} fill="none" stroke="var(--border)" strokeWidth={sw} />
        <motion.circle
          cx={50}
          cy={50}
          r={r}
          fill="none"
          stroke="url(#sp-grad)"
          strokeWidth={sw}
          strokeLinecap="round"
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          animate={inView ? { strokeDashoffset: off } : { strokeDashoffset: c }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          filter="url(#sp-glow)"
        />
      </svg>
      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        style={{ transformOrigin: "center center" }}
      >
        <motion.div
          className="h-[2px] w-[36%] origin-left"
          style={{
            background: dark
              ? "linear-gradient(90deg, #38BDF8, transparent)"
              : "linear-gradient(90deg, #2563EB, transparent)",
            borderRadius: 1,
          }}
          initial={{ rotate: -135 }}
          animate={inView ? { rotate: [0, 4, -2, 1, 0] } : { rotate: -135 }}
          transition={{ duration: 1.2, ease: "easeOut", delay: 0.4 }}
        />
      </motion.div>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span
          className="font-mono text-[26px] font-extrabold leading-none tracking-[-0.03em] md:text-[30px]"
          style={{ color: "var(--text)" }}
        >
          99
        </span>
        <span
          className="font-mono text-[8px] uppercase tracking-[0.1em]"
          style={{ color: "var(--text-muted)" }}
        >
          /100
        </span>
      </div>
    </div>
  );
}

/* ================================================================== */
/*  Line: Lead Conversion (+3.2x)                                      */
/* ================================================================== */

function LeadConversion({ dark }: { dark: boolean }) {
  const svgRef = React.useRef<SVGSVGElement>(null);
  const inView = useInView(svgRef, { once: true, margin: "-40px" });

  const W = 220;
  const H = 90;
  const pts = [
    [0.04, 0.72],
    [0.18, 0.68],
    [0.32, 0.55],
    [0.46, 0.48],
    [0.58, 0.38],
    [0.72, 0.28],
    [0.85, 0.18],
    [0.95, 0.1],
  ];

  const lineD = pts
    .map(([px, py], i) =>
      `${i === 0 ? "M" : "L"}${(px * W).toFixed(1)},${(py * H).toFixed(1)}`
    )
    .join(" ");
  const areaD = `${lineD} L${W},${H} L0,${H} Z`;
  const endPt = pts[pts.length - 1];

  return (
    <div className="flex flex-col items-center gap-1.5">
      <span
        className="font-mono text-[11px] font-bold tracking-[0.04em]"
        style={{ color: "var(--accent-bright)" }}
      >
        +3.2x
      </span>
      <svg
        ref={svgRef}
        viewBox={`0 0 ${W} ${H}`}
        className="h-[68px] w-full max-w-[220px]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="lc-grad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#38BDF8" />
          </linearGradient>
          <linearGradient id="lc-area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2563EB" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
          </linearGradient>
          <filter id="lc-glow">
            <feGaussianBlur stdDeviation="2.5" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        {[0.25, 0.5, 0.75].map((t) => (
          <line key={t} x1="0" y1={H * t} x2={W} y2={H * t} stroke="var(--border)" strokeWidth="0.5" />
        ))}
        <motion.path
          d={areaD}
          fill="url(#lc-area)"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        />
        <motion.path
          d={lineD}
          fill="none"
          stroke="#38BDF8"
          strokeWidth="5"
          strokeLinecap="round"
          opacity="0.12"
          initial={{ pathLength: 0 }}
          animate={inView ? { pathLength: 1 } : { pathLength: 0 }}
          transition={{ duration: 1.8, ease: "easeInOut" }}
        />
        <motion.path
          d={lineD}
          fill="none"
          stroke="url(#lc-grad)"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#lc-glow)"
          initial={{ pathLength: 0 }}
          animate={inView ? { pathLength: 1 } : { pathLength: 0 }}
          transition={{ duration: 1.8, ease: "easeInOut" }}
        />
        <motion.circle
          cx={endPt[0] * W}
          cy={endPt[1] * H}
          r="4"
          fill="#38BDF8"
          filter="url(#lc-glow)"
          initial={{ opacity: 0, scale: 0 }}
          animate={inView ? { opacity: 1, scale: [0, 1.4, 1] } : {}}
          transition={{ duration: 0.4, delay: 1.9 }}
          style={{ transformOrigin: `${endPt[0] * W}px ${endPt[1] * H}px` }}
        />
        <motion.circle
          cx={endPt[0] * W}
          cy={endPt[1] * H}
          r="8"
          fill="none"
          stroke="#38BDF8"
          strokeWidth="0.8"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={
            inView
              ? { opacity: [0, 0.4, 0], scale: [0.5, 1.6, 1] }
              : {}
          }
          transition={{ duration: 2, delay: 2 }}
          style={{ transformOrigin: `${endPt[0] * W}px ${endPt[1] * H}px` }}
        />
      </svg>
    </div>
  );
}

/* ================================================================== */
/*  Rings: 5-Day Launch (100%)                                         */
/* ================================================================== */

function LaunchRings({ dark }: { dark: boolean }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  const rings = [
    { r: 40, color: "#2563EB", sw: 5, delay: 0 },
    { r: 31, color: "#38BDF8", sw: 4.5, delay: 0.2 },
    { r: 22, color: "#60A5FA", sw: 4, delay: 0.4 },
  ];

  return (
    <div ref={ref} className="relative mx-auto h-[100px] w-[100px] md:h-[110px] md:w-[110px]">
      <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden="true">
        {rings.map((ring, i) => {
          const c = 2 * Math.PI * ring.r;
          const gap = 0.18;
          const baseOffset = c * gap;
          return (
            <g key={i}>
              <circle
                cx={50}
                cy={50}
                r={ring.r}
                fill="none"
                stroke="var(--border)"
                strokeWidth={ring.sw * 0.6}
              />
              <motion.circle
                cx={50}
                cy={50}
                r={ring.r}
                fill="none"
                stroke={ring.color}
                strokeWidth={ring.sw}
                strokeLinecap="round"
                strokeDasharray={c}
                initial={{ strokeDashoffset: c }}
                animate={
                  inView
                    ? { strokeDashoffset: baseOffset }
                    : { strokeDashoffset: c }
                }
                transition={{
                  duration: 1.3,
                  ease: [0.22, 1, 0.36, 1],
                  delay: ring.delay + 0.2,
                }}
                style={{
                  filter: `drop-shadow(0 0 ${2 + i}px ${ring.color}44)`,
                }}
              />
            </g>
          );
        })}
        <text
          x={50}
          y={54}
          textAnchor="middle"
          dominantBaseline="central"
          style={{
            fontFamily: "var(--font-mono), ui-monospace, monospace",
            fontSize: "18px",
            fontWeight: 800,
            fill: "var(--text)",
          }}
        >
          5
        </text>
        <text
          x={50}
          y={73}
          textAnchor="middle"
          dominantBaseline="central"
          style={{
            fontFamily: "var(--font-mono), ui-monospace, monospace",
            fontSize: "7.5px",
            fill: "var(--text-muted)",
            letterSpacing: "0.08em",
          }}
        >
          DAYS
        </text>
      </svg>
    </div>
  );
}

/* ================================================================== */
/*  Heatmap: Uptime & SEO (99.9%)                                      */
/* ================================================================== */

function UptimeHeatmap({ dark }: { dark: boolean }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  const cellStates = React.useMemo(
    () => [
      true, true, true, true, true,
      true, true, true, true, true,
      true, true, true, true, true,
      true, true, true, true, false,
    ],
    []
  );

  return (
    <div ref={ref} className="flex flex-col items-center gap-2">
      <span
        className="font-mono text-[11px] font-bold tracking-[0.04em]"
        style={{ color: "var(--accent-bright)" }}
      >
        99.9%
      </span>
      <div className="grid grid-cols-5 gap-[4px]" aria-hidden="true">
        {cellStates.map((active, i) => (
          <motion.div
            key={i}
            className="h-[14px] w-[14px] md:h-[16px] md:w-[16px]"
            style={{
              borderRadius: 3,
              background: active
                ? "#2563EB"
                : dark
                  ? "rgba(255,255,255,0.06)"
                  : "rgba(0,0,0,0.06)",
              boxShadow: active && dark
                ? "0 0 6px rgba(56,189,248,0.2)"
                : "none",
            }}
            initial={{ opacity: 0, scale: 0.6 }}
            animate={
              inView
                ? { opacity: 1, scale: 1 }
                : { opacity: 0, scale: 0.6 }
            }
            transition={{
              duration: 0.4,
              delay: i * 0.04 + 0.1,
              ease: "easeOut",
            }}
          />
        ))}
      </div>
      <span
        className="font-mono text-[8px] tracking-[0.06em]"
        style={{ color: "var(--text-muted)" }}
      >
        UPTIME / SEO
      </span>
    </div>
  );
}

/* ================================================================== */
/*  Bars: Page Engagement (95)                                         */
/* ================================================================== */

function EngagementBars({ dark }: { dark: boolean }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  const barData = [
    { h: 58, color: "#2563EB" },
    { h: 82, color: "#38BDF8" },
    { h: 66, color: "#2563EB" },
    { h: 92, color: "#38BDF8" },
    { h: 76, color: "#2563EB" },
  ];

  return (
    <div ref={ref} className="flex flex-col items-center gap-2">
      <span
        className="font-mono text-[11px] font-bold tracking-[0.04em]"
        style={{ color: "var(--accent-bright)" }}
      >
        95
      </span>
      <div className="flex items-end gap-[5px] h-[52px] md:h-[58px]">
        {barData.map((bar, i) => (
          <motion.div
            key={i}
            className="w-[8px] rounded-[3px]"
            style={{
              background: bar.color,
              boxShadow: dark ? `0 0 8px ${bar.color}33` : "none",
              transformOrigin: "bottom center",
              willChange: "transform",
            }}
            initial={{ scaleY: 0 }}
            animate={
              inView
                ? { scaleY: [1, 0.82 + i * 0.04, 1] }
                : { scaleY: 0 }
            }
            transition={{
              duration: 2.2,
              ease: "easeInOut",
              delay: 0.5 + i * 0.1,
              repeat: Infinity,
              repeatDelay: 3,
              repeatType: "loop",
            }}
          />
        ))}
      </div>
      <span
        className="font-mono text-[8px] tracking-[0.06em]"
        style={{ color: "var(--text-muted)" }}
      >
        ENGAGEMENT
      </span>
    </div>
  );
}

/* ================================================================== */
/*  Radar: Audit Score (A+)                                            */
/* ================================================================== */

function AuditRadar({ dark }: { dark: boolean }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  const cx = 50;
  const cy = 50;
  const R = 34;
  const n = 5;
  const values = [0.92, 0.88, 0.95, 0.8, 0.87];

  const getPt = (idx: number, val: number) => {
    const a = (Math.PI * 2 * idx) / n - Math.PI / 2;
    return `${(cx + val * R * Math.cos(a)).toFixed(2)},${(cy + val * R * Math.sin(a)).toFixed(2)}`;
  };

  const dataPoly = values.map((v, i) => getPt(i, v)).join(" ");
  const tickPolys = [0.4, 0.7, 1].map((s) =>
    Array.from({ length: n }, (_, i) => getPt(i, s)).join(" ")
  );

  return (
    <div ref={ref} className="relative mx-auto h-[100px] w-[100px] md:h-[110px] md:w-[110px]">
      <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id="ar-stroke" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#38BDF8" />
          </linearGradient>
          <radialGradient id="ar-fill" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#2563EB" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#2563EB" stopOpacity="0.05" />
          </radialGradient>
          <filter id="ar-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="1.5" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        {tickPolys.map((p, i) => (
          <polygon key={i} points={p} fill="none" stroke="var(--border)" strokeWidth="0.6" />
        ))}
        {Array.from({ length: n }).map((_, i) => {
          const a = (Math.PI * 2 * i) / n - Math.PI / 2;
          return (
            <line
              key={i}
              x1={cx}
              y1={cy}
              x2={(cx + R * Math.cos(a)).toFixed(2)}
              y2={(cy + R * Math.sin(a)).toFixed(2)}
              stroke="var(--border)"
              strokeWidth="0.6"
            />
          );
        })}
        <motion.polygon
          points={dataPoly}
          fill="#2563EB"
          opacity={0.06}
          filter="url(#ar-glow)"
          initial={{ scale: 0.6, opacity: 0 }}
          animate={
            inView
              ? {
                  scale: [0.6, 1.08, 0.94, 1],
                  opacity: [0, 0.1, 0.05, 0.06],
                }
              : { scale: 0.6, opacity: 0 }
          }
          transition={{ duration: 1.4, ease: "easeOut", delay: 0.3 }}
          style={{ transformOrigin: "50px 50px" }}
        />
        <motion.polygon
          points={dataPoly}
          fill="url(#ar-fill)"
          stroke="url(#ar-stroke)"
          strokeWidth="1.5"
          strokeLinejoin="round"
          filter="url(#ar-glow)"
          initial={{ scale: 0.5, opacity: 0 }}
          animate={inView ? { scale: 1, opacity: 1 } : { scale: 0.5, opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          style={{ transformOrigin: "50px 50px" }}
        />
        <motion.polygon
          points={dataPoly}
          fill="none"
          stroke="#38BDF8"
          strokeWidth="0.8"
          initial={{ scale: 0.5, opacity: 0 }}
          animate={
            inView
              ? {
                  scale: [0.88, 1.1, 0.88],
                  opacity: [0, 0.45, 0],
                }
              : {}
          }
          transition={{
            duration: 3,
            ease: "easeInOut",
            delay: 1,
            repeat: Infinity,
            repeatType: "loop",
          }}
          style={{ transformOrigin: "50px 50px" }}
        />
        {values.map((v, i) => {
          const a = (Math.PI * 2 * i) / n - Math.PI / 2;
          const x = cx + v * R * Math.cos(a);
          const y = cy + v * R * Math.sin(a);
          return (
            <motion.circle
              key={i}
              cx={x}
              cy={y}
              r="2.2"
              fill="#38BDF8"
              initial={{ opacity: 0, scale: 0 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.35, delay: 0.5 + i * 0.08 }}
              style={{ transformOrigin: `${x}px ${y}px` }}
            />
          );
        })}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <span
          className="font-mono text-[18px] font-extrabold leading-none tracking-[-0.03em]"
          style={{ color: "var(--text)" }}
        >
          A+
        </span>
      </div>
    </div>
  );
}

/* ================================================================== */
/*  Card chrome — themed wrapper                                        */
/* ================================================================== */

function CardSurface({ dark, children }: { dark: boolean; children: React.ReactNode }) {
  if (dark) {
    return (
      <div
        className="h-full w-full p-4 md:p-5"
        style={{
          borderRadius: "var(--radius)",
          background: "var(--card)",
          border: "var(--border-w) solid var(--border)",
          boxShadow: "0 1px 2px rgba(0,0,0,0.4), 0 0 0 1px rgba(255,255,255,0.03) inset",
          transition: "transform 300ms cubic-bezier(0.22,1,0.36,1), box-shadow 300ms ease, border-color 300ms ease",
        }}
        onMouseEnter={(e) => {
          const el = e.currentTarget;
          el.style.transform = "translateY(-3px)";
          el.style.boxShadow = "0 8px 24px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.05) inset, 0 0 30px rgba(37,99,235,0.08)";
          el.style.borderColor = "rgba(56,189,248,0.2)";
        }}
        onMouseLeave={(e) => {
          const el = e.currentTarget;
          el.style.transform = "translateY(0)";
          el.style.boxShadow = "0 1px 2px rgba(0,0,0,0.4), 0 0 0 1px rgba(255,255,255,0.03) inset";
          el.style.borderColor = "var(--border)";
        }}
      >
        {children}
      </div>
    );
  }

  const brutal = document.documentElement.dataset.theme === "neo-brutal";

  return (
    <div
      className="h-full w-full p-4 md:p-5"
      style={{
        borderRadius: brutal ? 2 : "var(--radius)",
        border: brutal ? "2px solid #09090b" : "var(--border-w) solid var(--border)",
        background: brutal ? "#fffdf5" : "var(--card)",
        boxShadow: brutal ? "4px 4px 0 #09090b" : "var(--shadow)",
        transition: "transform 250ms cubic-bezier(0.22,1,0.36,1), box-shadow 250ms ease",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget;
        if (brutal) {
          el.style.transform = "translate(-1px,-1px)";
          el.style.boxShadow = "6px 6px 0 #09090b";
        } else {
          el.style.transform = "translateY(-2px)";
          el.style.boxShadow = "var(--shadow-hover)";
        }
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget;
        if (brutal) {
          el.style.transform = "translate(0,0)";
          el.style.boxShadow = "4px 4px 0 #09090b";
        } else {
          el.style.transform = "translateY(0)";
          el.style.boxShadow = "var(--shadow)";
        }
      }}
    >
      {children}
    </div>
  );
}

/* ================================================================== */
/*  Shared card header                                                 */
/* ================================================================== */

function CardHead({
  icon: Icon,
  title,
  sub,
}: {
  icon: React.ComponentType<{ size: number }>;
  title: string;
  sub: string;
}) {
  return (
    <div>
      <div className="flex items-center gap-2.5">
        <span
          className="grid h-8 w-8 shrink-0 place-items-center md:h-9 md:w-9"
          style={{
            borderRadius: "var(--radius-sm, 8px)",
            background: "color-mix(in srgb, var(--accent) 16%, transparent)",
            border: "var(--border-w) solid color-mix(in srgb, var(--accent) 34%, transparent)",
            color: "var(--accent-bright)",
          }}
        >
          <Icon size={16} aria-hidden="true" />
        </span>
        <h3
          className="text-[13px] font-extrabold leading-snug tracking-[-0.015em] md:text-[14px]"
          style={{
            color: "var(--text)",
            fontFamily: "var(--font-display), var(--font-sans), system-ui",
          }}
        >
          {title}
        </h3>
      </div>
      <p
        className="mt-1.5 text-[11.5px] leading-[1.5] md:text-[12px]"
        style={{ color: "var(--text-muted)" }}
      >
        {sub}
      </p>
    </div>
  );
}

/* ================================================================== */
/*  MetricsBento — main component                                     */
/* ================================================================== */

const CARDS = [
  {
    id: "speed",
    icon: Gauge,
    title: "Mobile Speed",
    sub: "Lighthouse-optimized builds scoring 99/100 on real 4G.",
    value: "99",
    unit: "/100",
    body: (d: boolean) => <MobileSpeed dark={d} />,
  },
  {
    id: "conversion",
    icon: TrendingUp,
    title: "Lead Conversion",
    sub: "WhatsApp-enquiry routing that converts 3.2x more visitors.",
    value: "+3.2x",
    unit: "",
    body: (d: boolean) => <LeadConversion dark={d} />,
  },
  {
    id: "launch",
    icon: Clock,
    title: "5-Day Launch",
    sub: "Working preview in days, not weeks. Ship with confidence.",
    value: "100",
    unit: "%",
    body: (d: boolean) => <LaunchRings dark={d} />,
  },
  {
    id: "uptime",
    icon: Shield,
    title: "Uptime & SEO",
    sub: "Rock-solid hosting and on-page optimization from day one.",
    value: "99.9",
    unit: "%",
    body: (d: boolean) => <UptimeHeatmap dark={d} />,
  },
  {
    id: "engagement",
    icon: BarChart3,
    title: "Page Engagement",
    sub: "Performance-driven UX keeping visitors browsing longer.",
    value: "95",
    unit: "pts",
    body: (d: boolean) => <EngagementBars dark={d} />,
  },
  {
    id: "audit",
    icon: Star,
    title: "Audit Score",
    sub: "Transparent audits across performance, a11y and best practices.",
    value: "A+",
    unit: "",
    body: (d: boolean) => <AuditRadar dark={d} />,
  },
];

export default function MetricsBento() {
  const { theme } = useThemeVibe();
  const dark = theme === "dark-bento";

  return (
    <section
      id="metrics"
      className="relative px-4 py-10 sm:px-5 md:py-16"
    >
      {/* Section header */}
      <div className="mx-auto mb-8 max-w-[980px] text-center md:mb-10">
        <div
          className="font-mono text-[11px] font-bold uppercase tracking-[0.16em]"
          style={{ color: "var(--accent-bright)" }}
        >
          METRICS
        </div>
        <h2
          className="mt-2.5 text-[1.5rem] font-extrabold leading-[1.1] tracking-[-0.025em] md:text-[2.125rem]"
          style={{
            color: "var(--text)",
            fontFamily: "var(--font-display), var(--font-sans), system-ui",
          }}
        >
          Performance &amp; Engineering Metrics
        </h2>
        <p
          className="mx-auto mt-2.5 max-w-[540px] text-[13.5px] leading-[1.6] md:text-[14px]"
          style={{ color: "var(--text-muted)" }}
        >
          Real numbers from real builds. Every metric verified across live production sites.
        </p>
      </div>

      {/* Bento grid */}
      <div className="mx-auto max-w-[980px]">
        {/* Row 1: 3 equal cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {CARDS.slice(0, 3).map((card) => (
            <div key={card.id} className="flex min-w-0">
              <CardSurface dark={dark}>
                <div className="flex h-full flex-col gap-3 md:gap-4">
                  <CardHead icon={card.icon} title={card.title} sub={card.sub} />
                  <div className="flex flex-1 flex-col items-center justify-center py-1">
                    {card.body(dark)}
                  </div>
                  <div
                    className="flex items-baseline gap-1 border-t pt-2.5"
                    style={{ borderColor: "var(--border)" }}
                  >
                    <span
                      className="font-mono text-[22px] font-extrabold leading-none tracking-[-0.03em] md:text-[26px]"
                      style={{ color: "var(--text)" }}
                    >
                      {card.value}
                    </span>
                    {card.unit && (
                      <span
                        className="font-mono text-[12px] font-medium"
                        style={{ color: "var(--text-muted)" }}
                      >
                        {card.unit}
                      </span>
                    )}
                  </div>
                </div>
              </CardSurface>
            </div>
          ))}
        </div>

        {/* Row 2: 2 wider cards */}
        <div className="mt-3.5 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {CARDS.slice(3, 5).map((card) => (
            <div key={card.id} className="flex min-w-0">
              <CardSurface dark={dark}>
                <div className="flex h-full flex-col gap-3 md:gap-4">
                  <CardHead icon={card.icon} title={card.title} sub={card.sub} />
                  <div className="flex flex-1 flex-col items-center justify-center py-1">
                    {card.body(dark)}
                  </div>
                  <div
                    className="flex items-baseline gap-1 border-t pt-2.5"
                    style={{ borderColor: "var(--border)" }}
                  >
                    <span
                      className="font-mono text-[22px] font-extrabold leading-none tracking-[-0.03em] md:text-[26px]"
                      style={{ color: "var(--text)" }}
                    >
                      {card.value}
                    </span>
                    {card.unit && (
                      <span
                        className="font-mono text-[12px] font-medium"
                        style={{ color: "var(--text-muted)" }}
                      >
                        {card.unit}
                      </span>
                    )}
                  </div>
                </div>
              </CardSurface>
            </div>
          ))}
        </div>

        {/* Row 3: 1 full-width card (horizontal layout) */}
        <div className="mt-3.5">
          {CARDS.slice(5, 6).map((card) => (
            <div key={card.id} className="flex min-w-0">
              <CardSurface dark={dark}>
                <div className="flex flex-col gap-3 md:flex-row md:items-center">
                  <div className="flex-1">
                    <CardHead icon={card.icon} title={card.title} sub={card.sub} />
                  </div>
                  <div className="flex flex-1 items-center justify-center py-2 md:py-0">
                    {card.body(dark)}
                  </div>
                  <div
                    className="flex items-baseline gap-1 border-t border-[var(--border)] pt-2.5 md:w-[120px] md:border-t-0 md:pt-0 md:text-right"
                  >
                    <span
                      className="font-mono text-[22px] font-extrabold leading-none tracking-[-0.03em] md:text-[26px]"
                      style={{ color: "var(--text)" }}
                    >
                      {card.value}
                    </span>
                    {card.unit && (
                      <span
                        className="font-mono text-[12px] font-medium"
                        style={{ color: "var(--text-muted)" }}
                      >
                        {card.unit}
                      </span>
                    )}
                  </div>
                </div>
              </CardSurface>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
