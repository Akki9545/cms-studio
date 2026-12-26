"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useReducedMotion,
} from "framer-motion";
import { Menu, X } from "lucide-react";
import { site, waHref } from "@/config/site";
import { MagneticButton } from "@/components/MagneticButton";
import { useThemeVibe, type ThemeId } from "./theme-vibe";

/* ------------------------------------------------------------------ */
/* Sticky multi-page navbar:                                           */
/*   Desktop (md+) — strict 3-zone row:                                */
/*     Left   — transparent /logo.png (32px) + brand lockup            */
/*     Center — Home / Work / Estimator / Process (spring layoutId)    */
/*     Right  — single primary WhatsApp CTA (magnetic on desktop)      */
/*   Mobile (<768px) — brand + WhatsApp CTA + origin-aware menu        */
/* ------------------------------------------------------------------ */

const PILL_SPRING = { type: "spring", stiffness: 420, damping: 32 } as const;
const MENU_SPRING = {
  type: "spring",
  stiffness: 460,
  damping: 30,
  mass: 0.7,
} as const;

type NavbarChrome = {
  radius: number;
  background: string;
  menuBg: string;
  menuShadow: string;
  border: string;
  boxShadow: string;
  blur: boolean;
  linkRadius: number;
  activeBg: string;
  activeColor: string;
  activeBorder: string;
  activeShadow: string;
  activeWeight: number;
  idleColor: string;
  idleHoverBg: string;
  idleHoverColor: string;
  ctaBg: string;
  ctaText: string;
  ctaShadow: string;
  ctaRadius: number;
  ctaBorder: string;
  triggerBg: string;
  triggerBorder: string;
  triggerColor: string;
  triggerShadow: string;
};

const CHROME: Record<ThemeId, NavbarChrome> = {
  "dark-bento": {
    radius: 14,
    background: "rgba(14,16,21,0.78)",
    menuBg: "rgba(14,16,21,0.96)",
    menuShadow:
      "0 18px 42px -12px rgb(0 0 0 / 0.65), inset 0 1px 0 rgba(255,255,255,0.08)",
    border: "1px solid rgba(255,255,255,0.10)",
    boxShadow: "0 4px 20px rgb(0 0 0 / 0.4), inset 0 1px 0 rgba(255,255,255,0.06)",
    blur: true,
    linkRadius: 999,
    activeBg: "rgba(37,99,235,0.20)",
    activeColor: "#f8fafc",
    activeBorder: "1px solid rgba(56,189,248,0.38)",
    activeShadow: "inset 0 1px 0 rgba(255,255,255,0.10)",
    activeWeight: 600,
    idleColor: "#94a3b8",
    idleHoverBg: "rgba(255,255,255,0.06)",
    idleHoverColor: "#f8fafc",
    ctaBg: "linear-gradient(135deg, #2563eb, #38bdf8)",
    ctaText: "#ffffff",
    ctaShadow: "0 6px 20px rgb(37 99 235 / 0.40)",
    ctaRadius: 999,
    ctaBorder: "none",
    triggerBg: "rgba(255,255,255,0.06)",
    triggerBorder: "1px solid rgba(255,255,255,0.12)",
    triggerColor: "#f8fafc",
    triggerShadow: "none",
  },
  "swiss-minimal": {
    radius: 14,
    background: "rgba(255,255,255,0.90)",
    menuBg: "rgba(255,255,255,0.98)",
    menuShadow: "0 14px 32px -12px rgb(9 9 11 / 0.14)",
    border: "1px solid #e2e8f0",
    boxShadow: "0 4px 14px rgb(9 9 11 / 0.06)",
    blur: true,
    linkRadius: 999,
    activeBg: "#eff6ff",
    activeColor: "#1d4ed8",
    activeBorder: "1px solid #bfdbfe",
    activeShadow: "none",
    activeWeight: 700,
    idleColor: "#52525b",
    idleHoverBg: "#f4f4f5",
    idleHoverColor: "#09090b",
    ctaBg: "#1d4ed8",
    ctaText: "#ffffff",
    ctaShadow: "0 4px 14px rgb(29 78 216 / 0.22)",
    ctaRadius: 999,
    ctaBorder: "none",
    triggerBg: "#f4f4f5",
    triggerBorder: "1px solid #e2e8f0",
    triggerColor: "#09090b",
    triggerShadow: "none",
  },
  "neo-brutal": {
    radius: 2,
    background: "#fffdf5",
    menuBg: "#fffdf5",
    menuShadow: "4px 4px 0 #09090b",
    border: "2px solid #09090b",
    boxShadow: "4px 4px 0 #09090b",
    blur: false,
    linkRadius: 2,
    activeBg: "#bef264",
    activeColor: "#09090b",
    activeBorder: "2px solid #09090b",
    activeShadow: "2px 2px 0 #09090b",
    activeWeight: 800,
    idleColor: "#09090b",
    idleHoverBg: "#f5f3e9",
    idleHoverColor: "#09090b",
    ctaBg: "#bef264",
    ctaText: "#09090b",
    ctaShadow: "2px 2px 0 #09090b",
    ctaRadius: 2,
    ctaBorder: "2px solid #09090b",
    triggerBg: "#fffdf5",
    triggerBorder: "2px solid #09090b",
    triggerColor: "#09090b",
    triggerShadow: "2px 2px 0 #09090b",
  },
};

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "Estimator", href: "/estimator" },
  { label: "Process", href: "/process" },
] as const;

export function Navbar() {
  const { theme } = useThemeVibe();
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const c = CHROME[theme];
  const brutal = theme === "neo-brutal";

  const whatsappHref = waHref(
    "Hi Climbing Management Services — I'd like a free sample demo."
  );

  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  // Close mobile menu on route change.
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Close on Escape or outside pointerdown while open.
  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        triggerRef.current?.focus();
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) {
        setMobileOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [mobileOpen]);

  return (
    <header
      ref={headerRef}
      className="sticky top-2.5 z-50 mx-auto mt-2.5 w-[calc(100%-12px)] max-w-[1180px] sm:w-[calc(100%-24px)]"
      style={{
        borderRadius: c.radius,
        background: c.background,
        backdropFilter: c.blur ? "blur(12px)" : undefined,
        WebkitBackdropFilter: c.blur ? "blur(12px)" : undefined,
        border: c.border,
        boxShadow: c.boxShadow,
        transition:
          "background-color 250ms ease, border-color 250ms ease, box-shadow 250ms ease, border-radius 200ms ease",
      }}
    >
      <style>{`
        .nav-cta-suffix {
          display: none;
        }
        @media (min-width: 480px) {
          .nav-cta-suffix {
            display: inline;
          }
        }
        .cms-nav-link[data-active="false"]:hover {
          background: ${c.idleHoverBg} !important;
          color: ${c.idleHoverColor} !important;
        }
        .cms-nav-link:focus-visible,
        .cms-menu-trigger:focus-visible {
          outline: 2px solid var(--accent);
          outline-offset: 2px;
        }
      `}</style>

      {/* Main row */}
      <div className="flex items-center justify-between gap-1.5 px-2 py-2 sm:gap-4 sm:px-4 sm:py-2.5">
        {/* Left — transparent /logo.png (32px height) + compact brand lockup */}
        <Link
          href="/"
          className="flex min-w-0 items-center gap-1.5 no-underline sm:gap-2.5"
          aria-label={`${site.brandName} — go to home page`}
        >
          <img
            src={site.logoPath}
            alt={`${site.brandName} — ${site.subLabel} logo`}
            width={32}
            height={32}
            className="block h-8 w-8 shrink-0 object-contain"
          />
          <div className="flex min-w-0 flex-col">
            <span
              className="truncate whitespace-nowrap text-[10.5px] font-bold leading-tight tracking-[-0.025em] sm:text-[13.5px] sm:tracking-[-0.02em]"
              style={{
                color: "var(--text)",
                fontFamily: "var(--font-display), var(--font-sans), system-ui",
              }}
            >
              {site.brandName}
            </span>
            <span
              className="hidden font-mono text-[9px] uppercase leading-tight tracking-[0.08em] sm:block"
              style={{ color: "var(--text-muted)", marginTop: 1 }}
            >
              {site.subLabel}
            </span>
          </div>
        </Link>

        {/* Center — desktop route links (md+) with spring layoutId pill */}
        <LayoutGroup id="desktop-nav">
          <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((l) => {
              const active = isActive(l.href);
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  data-active={active ? "true" : "false"}
                  aria-current={active ? "page" : undefined}
                  className="cms-nav-link relative whitespace-nowrap px-[15px] py-[7px] text-[13px] leading-none tracking-[-0.01em] no-underline transition-colors"
                  style={{
                    borderRadius: c.linkRadius,
                    color: active ? c.activeColor : c.idleColor,
                    fontWeight: active ? c.activeWeight : 600,
                  }}
                >
                  {active ? (
                    <motion.span
                      layoutId="cms-navbar-active-pill"
                      transition={prefersReducedMotion ? { duration: 0 } : PILL_SPRING}
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{
                        borderRadius: c.linkRadius,
                        background: c.activeBg,
                        border: c.activeBorder,
                        boxShadow: c.activeShadow,
                      }}
                    />
                  ) : null}
                  {/* Reserve widest font-weight width to guarantee 0px shift */}
                  <span className="relative z-10 inline-grid place-items-center">
                    <span
                      aria-hidden="true"
                      className="invisible col-start-1 row-start-1 select-none"
                      style={{ fontWeight: c.activeWeight }}
                    >
                      {l.label}
                    </span>
                    <span className="col-start-1 row-start-1">{l.label}</span>
                  </span>
                </Link>
              );
            })}
          </nav>
        </LayoutGroup>

        {/* Right — WhatsApp CTA (magnetic on fine pointer desktop) + mobile trigger */}
        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <MagneticButton className="inline-flex shrink-0">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[36px] shrink-0 items-center justify-center whitespace-nowrap px-2.5 py-1.5 text-[11.5px] no-underline sm:px-4 sm:py-2 sm:text-[12.5px]"
              style={{
                borderRadius: c.ctaRadius,
                background: c.ctaBg,
                color: c.ctaText,
                fontWeight: brutal ? 800 : 600,
                letterSpacing: brutal ? "0.01em" : "-0.01em",
                border: c.ctaBorder,
                boxShadow: c.ctaShadow,
              }}
            >
              WhatsApp<span className="nav-cta-suffix">&nbsp;Us</span>
            </a>
          </MagneticButton>

          <button
            ref={triggerRef}
            type="button"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            aria-controls="cms-mobile-menu"
            onClick={() => setMobileOpen((open) => !open)}
            className="cms-menu-trigger inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center transition-colors md:hidden"
            style={{
              borderRadius: c.linkRadius,
              background: c.triggerBg,
              border: c.triggerBorder,
              color: c.triggerColor,
              boxShadow: c.triggerShadow,
            }}
          >
            <AnimatePresence mode="wait" initial={false}>
              {mobileOpen ? (
                <motion.span
                  key="close"
                  initial={prefersReducedMotion ? false : { opacity: 0, rotate: -45, scale: 0.85 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, rotate: 45, scale: 0.85 }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.14 }}
                  className="inline-flex"
                >
                  <X size={18} aria-hidden="true" />
                </motion.span>
              ) : (
                <motion.span
                  key="menu"
                  initial={prefersReducedMotion ? false : { opacity: 0, rotate: 45, scale: 0.85 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, rotate: -45, scale: 0.85 }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.14 }}
                  className="inline-flex"
                >
                  <Menu size={18} aria-hidden="true" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* Origin-aware mobile navigation dropdown (<768px) */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.nav
            id="cms-mobile-menu"
            aria-label="Mobile navigation"
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.92, y: -4 }
            }
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 1, scale: 1, y: 0 }
            }
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.92, y: -4 }
            }
            transition={prefersReducedMotion ? { duration: 0.1 } : MENU_SPRING}
            className="absolute right-0 top-[calc(100%+8px)] z-50 flex w-[min(228px,calc(100vw-24px))] flex-col gap-1 p-1.5 md:hidden"
            style={{
              transformOrigin: "top right",
              borderRadius: c.radius,
              background: c.menuBg,
              backdropFilter: c.blur ? "blur(14px)" : undefined,
              WebkitBackdropFilter: c.blur ? "blur(14px)" : undefined,
              border: c.border,
              boxShadow: c.menuShadow,
            }}
          >
            {NAV_LINKS.map((l) => {
              const active = isActive(l.href);
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  data-active={active ? "true" : "false"}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setMobileOpen(false)}
                  className="cms-nav-link flex min-h-[42px] items-center justify-between whitespace-nowrap px-3.5 py-2 text-[13.5px] leading-none tracking-[-0.01em] no-underline transition-colors"
                  style={{
                    borderRadius: c.linkRadius === 999 ? 10 : c.linkRadius,
                    background: active ? c.activeBg : "transparent",
                    color: active ? c.activeColor : c.idleColor,
                    border: active
                      ? c.activeBorder
                      : brutal
                        ? "2px solid transparent"
                        : "1px solid transparent",
                    boxShadow: active ? c.activeShadow : "none",
                    fontWeight: active ? c.activeWeight : 600,
                  }}
                >
                  <span>{l.label}</span>
                  {active ? (
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 shrink-0"
                      style={{
                        borderRadius: brutal ? 1 : 999,
                        background: brutal ? "#09090b" : "var(--accent-bright)",
                      }}
                    />
                  ) : null}
                </Link>
              );
            })}
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
