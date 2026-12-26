"use client";

import Image from "next/image";
import { useThemeVibe } from "./theme-vibe";

export function SoftwareProLogo({
  size = 32,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  const { theme } = useThemeVibe();
  const isBrutal = theme === "neo-brutal";

  return (
    <span className={`inline-flex shrink-0 items-center gap-1.5 ${className}`}>
      <Image
        src="/logo-mark.png"
        alt="Software Pro — logo mark"
        width={size}
        height={size}
        priority
        className="block h-auto w-auto"
        style={{ width: size, height: size }}
      />
      <span className="flex flex-col leading-none">
        <span
          className="whitespace-nowrap font-bold tracking-[-0.02em]"
          style={{
            fontSize: Math.max(9, size * 0.42),
            fontFamily: "var(--font-display), var(--font-sans), system-ui",
            color: "var(--text)",
          }}
        >
          SOFTWARE
          <span style={{ color: "#2563EB" }}>PRO</span>
        </span>
        <span
          className="hidden font-mono uppercase tracking-[0.08em]"
          style={{
            fontSize: Math.max(7, size * 0.28),
            color: "var(--text-muted)",
            marginTop: 1,
          }}
        >
          DIGITAL &amp; TECH STUDIO
        </span>
      </span>
    </span>
  );
}
