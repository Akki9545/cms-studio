import { ImageResponse } from "next/og";
import { site, phoneDisplay } from "@/config/site";

/**
 * OpenGraph / Twitter share card — served automatically by Next as /og.png
 * whenever the link is shared (WhatsApp, X, iMessage, LinkedIn…).
 * Clean dark theme: obsidian background, cobalt accent, sharp type.
 */
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${site.brandName} — high-converting websites & custom business apps, live in 5 days.`;

const CHIPS = ["5-Day Delivery", "100% Custom Code", "WhatsApp Lead Capture"];

export default async function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "#09090b",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* cobalt glow, top-right (radial gradient — renders cleanly in satori) */}
        <div
          style={{
            position: "absolute",
            top: -220,
            right: -180,
            width: 780,
            height: 780,
            background:
              "radial-gradient(circle, rgba(37,99,235,0.55) 0%, rgba(56,189,248,0.18) 40%, rgba(9,9,11,0) 68%)",
          }}
        />
        {/* hairline frame */}
        <div
          style={{
            position: "absolute",
            inset: 20,
            border: "1px solid rgba(148,163,184,0.25)",
            borderRadius: 14,
            pointerEvents: "none",
          }}
        />

        {/* top row — brand */}
        <div style={{ display: "flex", alignItems: "center", gap: 14, zIndex: 1 }}>
          <div
            style={{
              width: 42,
              height: 42,
              borderRadius: 10,
              background: "linear-gradient(135deg, #2563eb, #38bdf8)",
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "flex-end",
              gap: 3,
              padding: "0 10px 10px 10px",
              boxSizing: "border-box",
            }}
          >
            <div style={{ width: 6, height: 14, background: "rgba(255,255,255,0.85)", borderRadius: 2 }} />
            <div style={{ width: 6, height: 20, background: "rgba(255,255,255,0.9)", borderRadius: 2 }} />
            <div style={{ width: 6, height: 26, background: "#ffffff", borderRadius: 2 }} />
          </div>
          <div
            style={{
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "rgba(226,232,240,0.9)",
              fontFamily: "monospace",
            }}
          >
            {site.brandName}
          </div>
        </div>

        {/* middle — headline */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            zIndex: 1,
            maxWidth: 900,
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 68,
              fontWeight: 800,
              lineHeight: 1.06,
              color: "#ffffff",
              letterSpacing: "-0.02em",
            }}
          >
            Websites &amp; Custom
            <br />
            Business Apps
            <span style={{ color: "#38bdf8" }}> — Live in 5 Days.</span>
          </div>
          <div
            style={{
              marginTop: 22,
              fontSize: 26,
              lineHeight: 1.5,
              color: "#94a3b8",
              maxWidth: 780,
            }}
          >
            High-converting sites, e-commerce &amp; WhatsApp-integrated SaaS for
            local businesses, clinics and brands — built for Indian mobile
            networks.
          </div>
        </div>

        {/* bottom row — proof chips + phone */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", zIndex: 1 }}>
          <div style={{ display: "flex", gap: 12 }}>
            {CHIPS.map((c) => (
              <div
                key={c}
                style={{
                  padding: "10px 18px",
                  borderRadius: 999,
                  border: "1px solid rgba(56,189,248,0.4)",
                  background: "rgba(37,99,235,0.12)",
                  fontSize: 19,
                  fontWeight: 700,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  color: "#7dd3fc",
                  fontFamily: "monospace",
                }}
              >
                {c}
              </div>
            ))}
          </div>
          <div
            style={{
              fontSize: 21,
              fontWeight: 700,
              color: "#e2e8f0",
              fontFamily: "monospace",
              letterSpacing: "0.04em",
            }}
          >
            {phoneDisplay}
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
