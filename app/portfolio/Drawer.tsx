"use client";

import { useEffect, useState } from "react";
import {
  X,
  MessageCircle,
  Clock,
  Layers,
  Target,
  Sparkles,
  ExternalLink,
} from "lucide-react";
import { waHref } from "@/config/site";
import type { Project } from "@/config/projects";

export function ProjectDrawer({
  project,
  open,
  onClose,
}: {
  project: Project | null;
  open: boolean;
  onClose: () => void;
}) {
  // Keep the last project rendered so the exit animation has content.
  const [cached, setCached] = useState<Project | null>(project);
  useEffect(() => {
    if (project) setCached(project);
  }, [project]);

  const shown = project ?? cached;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  if (!shown) return null;

  const Icon = shown.icon;
  const ctaHref = waHref(shown.ctaMessage);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${shown.name} details`}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 100,
        pointerEvents: open ? "auto" : "none",
      }}
    >
      {/* Scrim */}
      <button
        type="button"
        aria-label="Close details"
        onClick={onClose}
        style={{
          position: "absolute",
          inset: 0,
          border: "none",
          background: "rgb(0 0 0 / 0.58)",
          opacity: open ? 1 : 0,
          transition: "opacity 300ms ease",
        }}
      />

      {/* Slide-over panel */}
      <aside
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          height: "100%",
          width: "min(440px, 100%)",
          background: "var(--card)",
          borderLeft: "var(--border-w) solid var(--border)",
          boxShadow: "-12px 0 48px -8px rgb(0 0 0 / 0.35)",
          display: "flex",
          flexDirection: "column",
          gap: 20,
          padding: "24px 24px 28px",
          overflowY: "auto",
          transform: open ? "translateX(0)" : "translateX(100%)",
          transition: "transform 340ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      >
        {/* Header */}
        <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
          <div
            aria-hidden="true"
            style={{
              width: 44,
              height: 44,
              borderRadius: "calc(var(--radius) - 2px)",
              flexShrink: 0,
              display: "grid",
              placeItems: "center",
              /* 22px glyph on a 16% accent tile is large enough to clear AA
                 on the dark card, so the icon stays brand cobalt. */
              background: "color-mix(in srgb, var(--accent) 16%, transparent)",
              color: "var(--accent)",
              border: "var(--border-w) solid var(--border)",
            }}
          >
            <Icon size={22} aria-hidden="true" />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div
              className="font-mono tabular"
              style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--text-muted)" }}
            >
              {shown.tag}
            </div>
            <h3 style={{ marginTop: 3, fontSize: 21, fontWeight: 800, letterSpacing: "-0.015em", color: "var(--text)" }}>
              {shown.name}
            </h3>
            <div style={{ marginTop: 2, fontSize: 12.5, color: "var(--text-muted)" }}>{shown.tagline}</div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            style={{
              flexShrink: 0,
              display: "grid",
              placeItems: "center",
              width: 34,
              height: 34,
              borderRadius: 999,
              border: "var(--border-w) solid var(--border)",
              background: "var(--card-2)",
              color: "var(--text)",
              cursor: "pointer",
              transition: "border-color 200ms ease, background-color 200ms ease",
            }}
          >
            <X size={17} aria-hidden="true" />
          </button>
        </div>

        {/* Problem */}
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 7, color: "var(--text-muted)" }}>
            <Target size={14} aria-hidden="true" />
            <span className="font-mono" style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" }}>
              Problem Solved
            </span>
          </div>
          <p style={{ marginTop: 8, fontSize: 13.5, lineHeight: 1.6, color: "var(--text)" }}>{shown.problem}</p>
        </div>

        {/* Tech stack */}
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 7, color: "var(--text-muted)" }}>
            <Layers size={14} aria-hidden="true" />
            <span className="font-mono" style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" }}>
              Tech Stack
            </span>
          </div>
          <div style={{ marginTop: 8, display: "flex", flexWrap: "wrap", gap: 6 }}>
            {shown.tech.map((t) => (
              <span
                key={t}
                className="font-mono tabular"
                style={{
                  padding: "4px 10px",
                  borderRadius: 999,
                  fontSize: 11,
                  fontWeight: 600,
                  background: "var(--card-2)",
                  color: "var(--text)",
                  border: "var(--border-w) solid var(--border)",
                }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Highlights */}
        {shown.highlights && shown.highlights.length > 0 ? (
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 7, color: "var(--text-muted)" }}>
              <Sparkles size={14} aria-hidden="true" />
              <span className="font-mono" style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" }}>
                Key Highlights
              </span>
            </div>
            <div style={{ marginTop: 8, display: "flex", flexWrap: "wrap", gap: 6 }}>
              {shown.highlights.map((h) => (
                <span
                  key={h}
                  className="font-mono tabular"
                  style={{
                    padding: "4px 10px",
                    borderRadius: 999,
                    fontSize: 11,
                    fontWeight: 600,
                    background: "color-mix(in srgb, var(--accent) 15%, transparent)",
                    color: "var(--accent-bright)",
                    border: "var(--border-w) solid var(--border)",
                  }}
                >
                  {h}
                </span>
              ))}
            </div>
          </div>
        ) : null}

        {/* Live access */}
        {shown.links && shown.links.length > 0 ? (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 8,
            }}
          >
            {shown.links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                  padding: "11px 14px",
                  borderRadius: "calc(var(--radius) - 2px)",
                  background: "var(--card-2)",
                  border: "var(--border-w) solid var(--border)",
                  color: "var(--text)",
                  fontSize: 13,
                  fontWeight: 700,
                  letterSpacing: "-0.01em",
                  textDecoration: "none",
                  transition: "border-color 200ms ease, box-shadow 200ms ease",
                }}
              >
                {l.label}
                <ExternalLink size={14} aria-hidden="true" style={{ color: "var(--accent-bright)" }} />
              </a>
            ))}
          </div>
        ) : null}

        {/* Delivery */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "12px 14px",
            borderRadius: "calc(var(--radius) - 2px)",
            background: "var(--card-2)",
            border: "var(--border-w) solid var(--border)",
          }}
        >
          <Clock size={18} aria-hidden="true" style={{ color: "var(--accent)" }} />
          <div>
            <div className="font-mono" style={{ fontSize: 9.5, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--text-muted)" }}>
              Delivery Time
            </div>
            <div style={{ marginTop: 2, fontSize: 15, fontWeight: 800, color: "var(--text)", letterSpacing: "-0.01em" }}>
              {shown.delivery}
            </div>
          </div>
        </div>

        {/* CTA */}
        <a
          href={ctaHref}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            marginTop: "auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 9,
            padding: "15px 18px",
            borderRadius: "calc(var(--radius) - 2px)",
            background: "var(--accent)",
            color: "var(--accent-text)",
            fontSize: 14,
            fontWeight: 700,
            textDecoration: "none",
            boxShadow: "var(--shadow)",
            transition: "box-shadow 200ms ease, transform 150ms ease",
          }}
        >
          <MessageCircle size={17} aria-hidden="true" />
          Want Something Similar?
        </a>
      </aside>
    </div>
  );
}
