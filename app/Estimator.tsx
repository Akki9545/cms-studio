"use client";

import { useEffect, useMemo, useRef, useState, type MouseEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Globe,
  ShoppingBag,
  LayoutDashboard,
  MessageCircle,
  MapPin,
  Boxes,
  Wrench,
  Clock,
  Check,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { site, waHref } from "@/config/site";
import { MagneticButton } from "@/components/MagneticButton";
import { useThemeVibe } from "./theme-vibe";

const TOGGLE_SPRING = { type: "spring", stiffness: 520, damping: 32 } as const;
const HANDOFF_FILL_MS = 550;
const HANDOFF_CHECK_PAUSE_MS = 120;
const HANDOFF_RESET_MS = 2200;

/* ------------------------------------------------------------------ */
/* Data                                                               */
/* ------------------------------------------------------------------ */

type PackageId = "website" | "ecommerce" | "saas";
type AddonId = "whatsapp" | "google" | "admin" | "maintenance";

interface Package {
  id: PackageId;
  name: string;
  sub: string;
  price: number;
  days: number;
  icon: LucideIcon;
}

interface Addon {
  id: AddonId;
  name: string;
  sub: string;
  price: number;
  /** true = billed every month; excluded from the one-time total */
  recurring: boolean;
  icon: LucideIcon;
}

const PACKAGES: Package[] = [
  {
    id: "website",
    name: "Business Website",
    sub: "5 pages · mobile-first · fast",
    price: 4999,
    days: 3,
    icon: Globe,
  },
  {
    id: "ecommerce",
    name: "E-Commerce / Catalog Store",
    sub: "catalog, cart & payments",
    price: 9999,
    days: 5,
    icon: ShoppingBag,
  },
  {
    id: "saas",
    name: "Custom Shop / Billing Web App",
    sub: "SaaS with admin & billing",
    price: 19999,
    days: 10,
    icon: LayoutDashboard,
  },
];

const ADDONS: Addon[] = [
  {
    id: "whatsapp",
    name: "WhatsApp Lead & Auto-Quote Integration",
    sub: "turn chats into booked jobs",
    price: 1500,
    recurring: false,
    icon: MessageCircle,
  },
  {
    id: "google",
    name: "Google Business Profile & Local SEO Setup",
    sub: "get found near you on Google",
    price: 1500,
    recurring: false,
    icon: MapPin,
  },
  {
    id: "admin",
    name: "Custom Admin Panel / Inventory Dashboard",
    sub: "manage stock & orders in-house",
    price: 4000,
    recurring: false,
    icon: Boxes,
  },
  {
    id: "maintenance",
    name: "Monthly Maintenance & Priority Support",
    sub: "uptime, backups & fast fixes",
    price: 999,
    recurring: true,
    icon: Wrench,
  },
];

/** Indian-format currency (en-IN): 1,00,000-style lakh grouping, zero decimals. */
const INR = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

const inr = (n: number) => INR.format(n);

/* ------------------------------------------------------------------ */
/* Small pieces                                                       */
/* ------------------------------------------------------------------ */

function LiveDot() {
  return (
    <span
      aria-hidden="true"
      style={{
        position: "relative",
        display: "inline-block",
        width: 7,
        height: 7,
        borderRadius: "50%",
        background: "var(--live)",
      }}
    >
      <span
        style={{
          position: "absolute",
          inset: -3,
          borderRadius: "50%",
          border: "1.5px solid var(--live)",
          animation: "est-pulse 2s ease-out infinite",
        }}
      />
    </span>
  );
}

function SubHeading({
  index,
  title,
  hint,
}: {
  index: string;
  title: string;
  hint: string;
}) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "baseline",
        gap: 10,
        flexWrap: "wrap",
      }}
    >
      <span
        className="font-mono tabular"
        style={{
          fontSize: 11,
          fontWeight: 700,
          letterSpacing: "0.08em",
          color: "var(--accent-bright)",
        }}
      >
        {index}
      </span>
      <h2
        style={{
          fontSize: 15,
          fontWeight: 700,
          letterSpacing: "-0.01em",
          color: "var(--text)",
          margin: 0,
        }}
      >
        {title}
      </h2>
      <span
        className="font-mono tabular"
        style={{
          fontSize: 10.5,
          color: "var(--text-muted)",
          letterSpacing: "0.04em",
        }}
      >
        {hint}
      </span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Base package card (radio)                                          */
/* ------------------------------------------------------------------ */

function PackageCard({
  pkg,
  selected,
  onSelect,
}: {
  pkg: Package;
  selected: boolean;
  onSelect: () => void;
}) {
  const Icon = pkg.icon;
  return (
    <label
      className="est-card min-h-[60px] gap-2.5 p-3 sm:gap-3 sm:p-4"
      style={{
        position: "relative",
        display: "flex",
        alignItems: "flex-start",
        borderRadius: "var(--radius)",
        border: "var(--border-w) solid " + (selected ? "var(--accent)" : "var(--border)"),
        background: selected
          ? "color-mix(in srgb, var(--accent) 10%, var(--card))"
          : "var(--card)",
        boxShadow: "var(--shadow)",
        cursor: "pointer",
        outline: "none",
      }}
    >
      <input
        type="radio"
        name="est-package"
        value={pkg.id}
        checked={selected}
        onChange={onSelect}
        style={{
          position: "absolute",
          width: 1,
          height: 1,
          padding: 0,
          margin: -1,
          overflow: "hidden",
          clip: "rect(0 0 0 0)",
          whiteSpace: "nowrap",
          border: 0,
        }}
      />

      {/* icon tile */}
      <span
        aria-hidden="true"
        className="flex h-[34px] w-[34px] shrink-0 items-center justify-center sm:h-10 sm:w-10"
        style={{
          borderRadius: "var(--radius-sm)",
          background: "color-mix(in srgb, var(--accent) 16%, transparent)",
          color: "var(--accent)",
        }}
      >
        <Icon size={18} />
      </span>

      {/* text */}
      <div style={{ flex: 1, minWidth: 0, paddingTop: 1 }}>
        <div style={{ fontSize: 14.5, fontWeight: 700, letterSpacing: "-0.01em", color: "var(--text)" }}>
          {pkg.name}
        </div>
        <div style={{ marginTop: 2, fontSize: 12, color: "var(--text-muted)" }}>{pkg.sub}</div>
      </div>

      {/* price + radio indicator */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-end",
          gap: 6,
          flexShrink: 0,
        }}
      >
        <span
          className="font-mono tabular"
          style={{
            fontSize: 15,
            fontWeight: 700,
            color: "var(--text)",
            letterSpacing: "-0.01em",
          }}
        >
          {inr(pkg.price)}
        </span>
        {/* radio dot */}
        <span
          aria-hidden="true"
          style={{
            width: 18,
            height: 18,
            borderRadius: "50%",
            border: selected ? "6px solid color-mix(in srgb, var(--accent) 30%, transparent)" : "var(--border-w) solid var(--border)",
            background: selected ? "var(--accent)" : "transparent",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transition: "background-color 180ms ease, border-color 180ms ease",
          }}
        >
          {selected ? (
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--accent-text)" }} />
          ) : null}
        </span>
      </div>
    </label>
  );
}

/* ------------------------------------------------------------------ */
/* Add-on row (tactile pill toggle switch with squash/stretch)        */
/* ------------------------------------------------------------------ */

function AddonRow({
  addon,
  checked,
  brutal,
  onToggle,
}: {
  addon: Addon;
  checked: boolean;
  brutal: boolean;
  onToggle: () => void;
}) {
  const Icon = addon.icon;
  const prefersReducedMotion = useReducedMotion();
  const [toggleTick, setToggleTick] = useState(0);

  const handleToggle = () => {
    setToggleTick((tick) => tick + 1);
    onToggle();
  };

  return (
    <label
      className="est-add min-h-[52px] gap-2 px-2.5 py-3 sm:gap-2.5 sm:px-3.5"
      style={{
        position: "relative",
        display: "flex",
        alignItems: "center",
        borderRadius: "var(--radius)",
        border:
          "var(--border-w) solid " + (checked ? "var(--accent)" : "var(--border)"),
        background: checked
          ? "color-mix(in srgb, var(--accent) 8%, var(--card))"
          : "var(--card)",
        boxShadow: "var(--shadow)",
        cursor: "pointer",
        outline: "none",
      }}
    >
      <input
        type="checkbox"
        role="switch"
        aria-checked={checked}
        value={addon.id}
        checked={checked}
        onChange={handleToggle}
        style={{
          position: "absolute",
          width: 1,
          height: 1,
          padding: 0,
          margin: -1,
          overflow: "hidden",
          clip: "rect(0 0 0 0)",
          whiteSpace: "nowrap",
          border: 0,
        }}
      />

      {/* Tactile toggle switch (pill on dark/minimal, sharp 2px on neo-brutal) */}
      <span
        aria-hidden="true"
        className="relative flex h-5 w-9 shrink-0 items-center p-[2px] sm:h-[22px] sm:w-10"
        style={{
          justifyContent: checked ? "flex-end" : "flex-start",
          borderRadius: brutal ? 2 : 999,
          border:
            "var(--border-w) solid " + (checked ? "var(--accent)" : "var(--border)"),
          background: checked ? "var(--accent)" : "var(--card-2)",
          transition: "background-color 180ms ease, border-color 180ms ease",
        }}
      >
        {/* Outer motion.span handles spring slide; inner handles squash/stretch cleanly */}
        <motion.span
          layout
          transition={prefersReducedMotion ? { duration: 0 } : TOGGLE_SPRING}
          className="block aspect-square h-full"
        >
          <motion.span
            key={toggleTick}
            initial={
              toggleTick > 0 && !prefersReducedMotion
                ? { scaleX: 1, scaleY: 1 }
                : false
            }
            animate={
              toggleTick > 0 && !prefersReducedMotion
                ? { scaleX: [1, 1.25, 1], scaleY: [1, 0.88, 1] }
                : undefined
            }
            transition={{ duration: 0.28, times: [0, 0.42, 1], ease: "easeOut" }}
            className="block h-full w-full"
            style={{
              borderRadius: brutal ? 1 : 999,
              background: checked ? "var(--accent-text)" : "var(--text-muted)",
              transformOrigin: "center",
              boxShadow: brutal ? "none" : "0 1px 2px rgb(0 0 0 / 0.28)",
              transition: "background-color 160ms ease",
            }}
          />
        </motion.span>
      </span>

      {/* icon + text */}
      <span
        aria-hidden="true"
        className="hidden h-[26px] w-[26px] shrink-0 items-center justify-center sm:flex"
        style={{
          borderRadius: "var(--radius-sm)",
          background: "color-mix(in srgb, var(--accent) 14%, transparent)",
          color: "var(--accent)",
        }}
      >
        <Icon size={14} />
      </span>

      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 13.5, fontWeight: 600, color: "var(--text)", lineHeight: 1.3 }}>
          {addon.name}
        </div>
        <div style={{ marginTop: 1, fontSize: 11, color: "var(--text-muted)" }}>{addon.sub}</div>
      </div>

      {/* price */}
      <span
        className="font-mono tabular text-[12.5px] sm:text-[13px]"
        style={{
          flexShrink: 0,
          fontWeight: 700,
          color: "var(--text)",
          whiteSpace: "nowrap",
        }}
      >
        +{inr(addon.price)}
        {addon.recurring ? <span style={{ color: "var(--text-muted)", fontWeight: 500, fontSize: 11 }}> /mo</span> : null}
      </span>
    </label>
  );
}

/* ------------------------------------------------------------------ */
/* Section                                                            */
/* ------------------------------------------------------------------ */

type HandoffState = "idle" | "preparing" | "done" | "fallback";

export function Estimator() {
  const { theme } = useThemeVibe();
  const brutal = theme === "neo-brutal";
  const prefersReducedMotion = useReducedMotion();

  const [baseId, setBaseId] = useState<PackageId>("website");
  const [chosen, setChosen] = useState<AddonId[]>([]);
  const [businessName, setBusinessName] = useState("");
  const [handoff, setHandoff] = useState<HandoffState>("idle");
  const timersRef = useRef<number[]>([]);

  const clearHandoffTimers = () => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  };

  useEffect(() => {
    return () => {
      for (const id of timersRef.current) {
        window.clearTimeout(id);
      }
      timersRef.current = [];
    };
  }, []);

  const base = PACKAGES.find((p) => p.id === baseId)!;
  const selectedAddons = useMemo(
    () => ADDONS.filter((a) => chosen.includes(a.id)),
    [chosen],
  );

  const toggleAddon = (id: AddonId) =>
    setChosen((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]));

  /* Live totals */
  const oneTime =
    base.price +
    selectedAddons.filter((a) => !a.recurring).reduce((s, a) => s + a.price, 0);
  const monthly = selectedAddons
    .filter((a) => a.recurring)
    .reduce((s, a) => s + a.price, 0);

  /* Pre-filled WhatsApp message (deep link built from config/site) */
  const estimateWaHref = useMemo(() => {
    const business = businessName.trim();
    const lines: string[] = [
      `Hi ${site.brandName} — I'd like to lock in my project estimate.`,
      "",
      `Business: ${business || "(add my business name)"}`,
      `Package: ${base.name} (${inr(base.price)})`,
    ];
    if (selectedAddons.length) {
      lines.push(`Add-ons (${selectedAddons.length}):`);
      for (const a of selectedAddons) {
        lines.push(`  • ${a.name}  (+${inr(a.price)}${a.recurring ? "/mo" : ""})`);
      }
    } else {
      lines.push("Add-ons: none for now");
    }
    lines.push(
      "",
      `Estimated total: ${inr(oneTime)}${monthly ? ` + ${inr(monthly)}/mo` : ""}`,
      `Timeline: ~${base.days} days to launch`,
      "",
      "Ready to start — 50% advance to begin.",
    );
    return waHref(lines.join("\n"));
  }, [base, selectedAddons, businessName, oneTime, monthly]);

  // Reset post-handoff states whenever the quote changes so stale status never lingers.
  useEffect(() => {
    setHandoff((cur) => (cur === "done" || cur === "fallback" ? "idle" : cur));
  }, [estimateWaHref]);

  const handleLockClick = (e: MouseEvent<HTMLAnchorElement>) => {
    // Fallback mode lets the browser follow the native <a> synchronously (0% blocker risk).
    if (handoff === "fallback") {
      clearHandoffTimers();
      const resetId = window.setTimeout(() => setHandoff("idle"), 400);
      timersRef.current.push(resetId);
      return;
    }

    if (handoff === "preparing") {
      e.preventDefault();
      return;
    }

    e.preventDefault();
    clearHandoffTimers();
    setHandoff("preparing");

    const targetUrl = estimateWaHref;
    const fillMs = prefersReducedMotion ? 100 : HANDOFF_FILL_MS;
    const checkPauseMs = prefersReducedMotion ? 0 : HANDOFF_CHECK_PAUSE_MS;

    const doneId = window.setTimeout(() => {
      setHandoff("done");

      const openId = window.setTimeout(() => {
        const popup = window.open(targetUrl, "_blank");
        if (popup) {
          popup.opener = null;
          const resetId = window.setTimeout(() => {
            setHandoff("idle");
          }, HANDOFF_RESET_MS);
          timersRef.current.push(resetId);
        } else {
          // Strict popup blocker intercepted delayed open — present direct synchronous link.
          setHandoff("fallback");
        }
      }, checkPauseMs);
      timersRef.current.push(openId);
    }, fillMs);

    timersRef.current.push(doneId);
  };

  return (
    <section
      id="pricing"
      className="relative px-4 py-10 sm:px-5 md:py-16"
    >
      <style>{`
        @keyframes est-pulse {
          0% { transform: scale(0.6); opacity: 0.9; }
          70% { transform: scale(1.6); opacity: 0; }
          100% { transform: scale(1.6); opacity: 0; }
        }
        #pricing .est-card, #pricing .est-add {
          transition: transform 200ms cubic-bezier(0.22,1,0.36,1), box-shadow 200ms ease, border-color 200ms ease, background-color 200ms ease;
        }
        #pricing .est-card:hover, #pricing .est-add:hover {
          transform: translateY(-2px);
          box-shadow: var(--shadow-hover);
          border-color: color-mix(in srgb, var(--accent) 40%, var(--border));
        }
        #pricing .est-card:focus-within, #pricing .est-add:focus-within {
          box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent) 40%, transparent), var(--shadow);
          border-color: var(--accent);
        }
        body[data-theme="neo-brutal"] #pricing .est-card:hover,
        body[data-theme="neo-brutal"] #pricing .est-add:hover {
          transform: translate(-1px, -1px);
        }
        #pricing .est-wa-cta {
          transition: box-shadow 200ms ease, filter 180ms ease;
        }
        #pricing .est-wa-cta:hover {
          box-shadow: 0 8px 24px rgb(37 211 102 / 0.5);
        }
        #pricing .est-wa-cta:focus-visible {
          outline: 2px solid var(--accent);
          outline-offset: 2px;
        }
      `}</style>

      {/* Section header */}
      <div className="mx-auto mb-6 max-w-[980px] text-center md:mb-8">
        <div
          className="font-mono tabular text-[11px] font-bold uppercase tracking-[0.16em]"
          style={{ color: "var(--accent-bright)" }}
        >
          step-03 / instant-estimator
        </div>
        <h1
          className="mt-2.5 text-[1.5rem] font-extrabold leading-[1.1] tracking-[-0.025em] md:text-[2.125rem]"
          style={{
            color: "var(--text)",
            fontFamily: "var(--font-display), var(--font-sans), system-ui",
          }}
        >
          Your Estimate in <span style={{ color: "var(--accent-bright)" }}>60 Seconds</span>
        </h1>
        <p
          className="mx-auto mt-2.5 max-w-[540px] text-[13.5px] leading-[1.6] md:text-[14px]"
          style={{ color: "var(--text-muted)" }}
        >
          Pick a starting point, add power-ups, and watch your total update live.
          No calls required — lock your estimate on WhatsApp in one tap.
        </p>
      </div>

      {/* Two-column on lg+ (1024px+); single stacked column below 1024px */}
      <div className="mx-auto grid max-w-[980px] grid-cols-1 items-stretch gap-5 lg:grid-cols-[1fr_360px]">
        {/* ---------------- Left: selectors ---------------- */}
        <div style={{ display: "flex", flexDirection: "column", gap: 26, minWidth: 0 }}>
          {/* Base project type */}
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <SubHeading index="01" title="Base Project Type" hint="pick one" />
            <div
              role="radiogroup"
              aria-label="Base project type"
              style={{ display: "flex", flexDirection: "column", gap: 10 }}
            >
              {PACKAGES.map((pkg) => (
                <PackageCard
                  key={pkg.id}
                  pkg={pkg}
                  selected={baseId === pkg.id}
                  onSelect={() => setBaseId(pkg.id)}
                />
              ))}
            </div>
          </div>

          {/* Power add-ons */}
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <SubHeading index="02" title="Power Add-Ons" hint="multi-select · optional" />
            <div
              role="group"
              aria-label="Optional add-ons"
              style={{ display: "flex", flexDirection: "column", gap: 10 }}
            >
              {ADDONS.map((addon) => (
                <AddonRow
                  key={addon.id}
                  addon={addon}
                  checked={chosen.includes(addon.id)}
                  brutal={brutal}
                  onToggle={() => toggleAddon(addon.id)}
                />
              ))}
            </div>
          </div>
        </div>

        {/* ---------------- Right: summary (sticky only on lg+ 1024px+) ---------------- */}
        <div className="min-w-0">
          <div className="lg:sticky lg:top-[88px]">
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                borderRadius: "var(--radius)",
                border: "var(--border-w) solid var(--border)",
                background: "var(--card)",
                boxShadow: "var(--shadow)",
                overflow: "hidden",
              }}
            >
              {/* header */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 8,
                  padding: "14px 16px",
                  background: "var(--card-2)",
                  borderBottom: "var(--border-w) solid var(--border)",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
                  <LiveDot />
                  <span
                    className="font-mono tabular"
                    style={{
                      fontSize: 11,
                      fontWeight: 700,
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      color: "var(--text)",
                    }}
                  >
                    Live Summary
                  </span>
                </div>
                <span
                  className="font-mono tabular"
                  style={{
                    fontSize: 10,
                    fontWeight: 600,
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                    color: "var(--text-muted)",
                  }}
                >
                  updates instantly
                </span>
              </div>

              {/* body */}
              <div className="flex flex-col gap-3.5 p-4 md:p-5">
                {/* business name */}
                <label style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  <span
                    className="font-mono tabular"
                    style={{
                      fontSize: 10.5,
                      fontWeight: 600,
                      letterSpacing: "0.06em",
                      textTransform: "uppercase",
                      color: "var(--text-muted)",
                    }}
                  >
                    Your Business Name <span style={{ color: "var(--accent-bright)" }}>· optional</span>
                  </span>
                  <input
                    type="text"
                    value={businessName}
                    maxLength={80}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="e.g. Sharma & Sons Dental"
                    aria-label="Your business name"
                    style={{
                      padding: "10px 12px",
                      borderRadius: "var(--radius-sm)",
                      border: "var(--border-w) solid var(--border)",
                      background: "var(--card-2)",
                      color: "var(--text)",
                      fontSize: 13.5,
                      fontWeight: 500,
                      outline: "none",
                      transition: "border-color 180ms ease, box-shadow 180ms ease",
                    }}
                    onFocus={(e) => {
                      e.currentTarget.style.borderColor = "var(--accent)";
                      e.currentTarget.style.boxShadow =
                        "0 0 0 3px color-mix(in srgb, var(--accent) 30%, transparent)";
                    }}
                    onBlur={(e) => {
                      e.currentTarget.style.borderColor = "var(--border)";
                      e.currentTarget.style.boxShadow = "none";
                    }}
                  />
                </label>

                {/* line items */}
                <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      gap: 10,
                      padding: "8px 0",
                      fontSize: 13,
                    }}
                  >
                    <span style={{ color: "var(--text)", fontWeight: 600 }}>
                      {base.name}
                    </span>
                    <span className="font-mono tabular" style={{ color: "var(--text)", fontWeight: 600 }}>
                      {inr(base.price)}
                    </span>
                  </div>

                  {selectedAddons.length ? (
                    selectedAddons.map((a) => (
                      <div
                        key={a.id}
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          gap: 10,
                          padding: "6px 0",
                          fontSize: 12.5,
                        }}
                      >
                        <span style={{ color: "var(--text-muted)" }}>{a.name}</span>
                        <span
                          className="font-mono tabular"
                          style={{ color: "var(--text-muted)", whiteSpace: "nowrap" }}
                        >
                          +{inr(a.price)}
                          {a.recurring ? "/mo" : ""}
                        </span>
                      </div>
                    ))
                  ) : (
                    <div style={{ padding: "6px 0", fontSize: 12, color: "var(--text-muted)" }}>
                      No add-ons yet
                    </div>
                  )}
                </div>

                {/* divider */}
                <div style={{ height: 1, background: "var(--border)", opacity: 0.7 }} />

                {/* total */}
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "baseline",
                      justifyContent: "space-between",
                      gap: 10,
                    }}
                  >
                    <span
                      className="font-mono tabular"
                      style={{
                        fontSize: 11,
                        fontWeight: 700,
                        letterSpacing: "0.1em",
                        textTransform: "uppercase",
                        color: "var(--text-muted)",
                      }}
                    >
                      Total
                    </span>
                    <span
                      className="font-mono tabular"
                      style={{
                        fontSize: 28,
                        fontWeight: 800,
                        letterSpacing: "-0.02em",
                        color: "var(--accent-bright)",
                        lineHeight: 1,
                      }}
                    >
                      {inr(oneTime)}
                    </span>
                  </div>
                  {monthly ? (
                    <div
                      style={{
                        marginTop: 4,
                        textAlign: "right",
                        fontSize: 12.5,
                        color: "var(--text-muted)",
                      }}
                    >
                      + {inr(monthly)}/mo recurring
                    </div>
                  ) : null}
                </div>

                {/* timeline */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    padding: "10px 12px",
                    borderRadius: "var(--radius-sm)",
                    background: "color-mix(in srgb, var(--live) 14%, transparent)",
                    border: "var(--border-w) solid color-mix(in srgb, var(--live) 40%, transparent)",
                  }}
                >
                  <Clock size={16} style={{ color: "var(--live)", flexShrink: 0 }} />
                  <div style={{ fontSize: 12.5, lineHeight: 1.35 }}>
                    <div style={{ fontWeight: 700, color: "var(--text)" }}>
                      ≈ {base.days} days to launch
                    </div>
                    <div style={{ color: "var(--text-muted)" }}>
                      counted from a signed estimate
                    </div>
                  </div>
                </div>

                {/* CTA — magnetic on desktop + 550ms progress morph to WhatsApp */}
                <MagneticButton className="w-full" disabled={handoff === "preparing"}>
                  <a
                    href={estimateWaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleLockClick}
                    aria-busy={handoff === "preparing"}
                    aria-live="polite"
                    className="est-wa-cta relative flex min-h-[48px] w-full items-center justify-center overflow-hidden px-4 py-3 text-[14px] font-extrabold tracking-[-0.01em] no-underline"
                    style={{
                      borderRadius: "var(--radius-sm)",
                      background: "#25d366",
                      color: "#053e1f",
                      boxShadow: "0 6px 18px rgb(37 211 102 / 0.35)",
                      cursor: handoff === "preparing" ? "progress" : "pointer",
                    }}
                  >
                    {/* Progress fill overlay */}
                    <AnimatePresence>
                      {handoff === "preparing" || handoff === "done" || handoff === "fallback" ? (
                        <motion.span
                          key="handoff-fill"
                          aria-hidden="true"
                          initial={
                            prefersReducedMotion ? { scaleX: 1 } : { scaleX: 0 }
                          }
                          animate={{ scaleX: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{
                            scaleX: {
                              duration: prefersReducedMotion ? 0 : HANDOFF_FILL_MS / 1000,
                              ease: [0.22, 1, 0.36, 1],
                            },
                            opacity: { duration: 0.2 },
                          }}
                          className="pointer-events-none absolute inset-0"
                          style={{
                            transformOrigin: "left",
                            background: "rgba(255, 255, 255, 0.24)",
                            borderRight:
                              handoff === "preparing"
                                ? "1px solid rgba(255, 255, 255, 0.45)"
                                : "none",
                          }}
                        />
                      ) : null}
                    </AnimatePresence>

                    {/* Morphing label + icon */}
                    <span className="relative z-10 inline-flex items-center justify-center gap-2">
                      <AnimatePresence mode="wait" initial={false}>
                        {handoff === "preparing" ? (
                          <motion.span
                            key="preparing"
                            initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                            transition={{ duration: prefersReducedMotion ? 0 : 0.14 }}
                            className="inline-flex items-center gap-2 whitespace-nowrap"
                          >
                            <MessageCircle size={17} aria-hidden="true" />
                            Preparing Quote...
                          </motion.span>
                        ) : handoff === "done" ? (
                          <motion.span
                            key="done"
                            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.88 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
                            transition={{
                              type: "spring",
                              stiffness: 480,
                              damping: 26,
                            }}
                            className="inline-flex items-center gap-2 whitespace-nowrap"
                          >
                            <Check size={18} strokeWidth={2.75} aria-hidden="true" />
                            Quote Ready
                          </motion.span>
                        ) : handoff === "fallback" ? (
                          <motion.span
                            key="fallback"
                            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                            transition={{ duration: prefersReducedMotion ? 0 : 0.16 }}
                            className="inline-flex items-center gap-2 whitespace-nowrap"
                          >
                            <Check size={18} strokeWidth={2.75} aria-hidden="true" />
                            Open WhatsApp Quote
                          </motion.span>
                        ) : (
                          <motion.span
                            key="idle"
                            initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                            transition={{ duration: prefersReducedMotion ? 0 : 0.14 }}
                            className="inline-flex items-center gap-2 whitespace-nowrap"
                          >
                            <MessageCircle size={18} aria-hidden="true" />
                            Lock Estimate on WhatsApp
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </span>
                  </a>
                </MagneticButton>

                {/* fine print */}
                <div
                  style={{
                    display: "flex",
                    gap: 9,
                    fontSize: 11.5,
                    lineHeight: 1.5,
                    color: "var(--text-muted)",
                  }}
                >
                  <ShieldCheck
                    size={16}
                    style={{ color: "var(--accent)", flexShrink: 0, marginTop: 1 }}
                    aria-hidden="true"
                  />
                  <span>
                    50% advance to start. Domain &amp; hosting billed directly at
                    actuals — zero hidden markups.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
