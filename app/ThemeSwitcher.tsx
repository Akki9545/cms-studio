"use client";

import { LayoutGroup, motion, useReducedMotion } from "framer-motion";
import { useThemeVibe, type ThemeId } from "./theme-vibe";

/* ------------------------------------------------------------------ */
/* Floating bottom theme switcher dock (desktop + thumb-friendly       */
/* mobile). Crisp readable text labels — zero mystery dot icons.       */
/* ------------------------------------------------------------------ */

const PILL_SPRING = { type: "spring", stiffness: 420, damping: 32 } as const;

const DOCK_ITEMS: readonly { id: ThemeId; label: string }[] = [
  { id: "dark-bento", label: "Dark" },
  { id: "swiss-minimal", label: "Minimal" },
  { id: "neo-brutal", label: "Brutal" },
];

export function ThemeSwitcher() {
  const { theme, setTheme } = useThemeVibe();
  const prefersReducedMotion = useReducedMotion();

  const isDark = theme === "dark-bento";
  const isBrutal = theme === "neo-brutal";

  const dockClass = isDark
    ? "rounded-full border border-white/15 bg-[#0E1015]/90 backdrop-blur-md shadow-2xl"
    : isBrutal
      ? "rounded-[2px] border-2 border-[#09090B] bg-[#FFFDF5] shadow-[4px_4px_0_#09090B]"
      : "rounded-full border border-[#E2E8F0] bg-white/95 backdrop-blur-md shadow-lg";

  const activePillClass = isDark
    ? "rounded-full bg-[#2563EB]"
    : isBrutal
      ? "rounded-[2px] border-2 border-[#09090B] bg-[#BEF264]"
      : "rounded-full bg-[#09090B]";

  const getButtonTextColor = (active: boolean) => {
    if (isBrutal) return "#09090B";
    if (isDark) return active ? "#FFFFFF" : "#94A3B8";
    return active ? "#FFFFFF" : "#475569";
  };

  return (
    <div className="fixed bottom-4 left-1/2 z-50 -translate-x-1/2 md:left-auto md:right-6 md:translate-x-0">
      <LayoutGroup id="theme-dock">
        <div
          role="group"
          aria-label="Theme switcher"
          className={`flex items-center gap-0.5 py-1 px-1.5 text-xs transition-colors duration-200 ${dockClass}`}
        >
          {DOCK_ITEMS.map((item) => {
            const active = theme === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => setTheme(item.id)}
                className="relative flex min-h-[30px] cursor-pointer items-center justify-center whitespace-nowrap border-0 bg-transparent px-2 py-1 text-xs font-semibold tracking-[-0.01em] outline-none transition-colors duration-150 md:min-h-0"
                style={{
                  color: getButtonTextColor(active),
                  fontWeight: isBrutal && active ? 800 : 600,
                }}
              >
                {active ? (
                  <motion.span
                    layoutId="cms-theme-dock-active"
                    transition={prefersReducedMotion ? { duration: 0 } : PILL_SPRING}
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 ${activePillClass}`}
                  />
                ) : null}
                {/* Reserve boldest width so switching theme never shifts dock items */}
                <span className="relative z-10 inline-grid place-items-center">
                  <span
                    aria-hidden="true"
                    className="invisible col-start-1 row-start-1 select-none font-extrabold"
                  >
                    {item.label}
                  </span>
                  <span className="col-start-1 row-start-1">{item.label}</span>
                </span>
              </button>
            );
          })}
        </div>
      </LayoutGroup>
    </div>
  );
}
