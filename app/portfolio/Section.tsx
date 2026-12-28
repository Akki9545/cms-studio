"use client";

import { useCallback, useState, type ReactNode, type CSSProperties, type KeyboardEvent } from "react";
import { LayoutGroup, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useThemeVibe, type ThemeId } from "../theme-vibe";
import { PROJECTS, type Project, type ProjectId } from "@/config/projects";
import SpotlightCard from "@/components/SpotlightCard";
import {
  AarogyaPreview,
  SahiLimitPreview,
  LocalPreview,
  UseLoPreview,
  type LocalTab,
} from "./frames";
import { ProjectDrawer } from "./Drawer";

/* ------------------------------------------------------------------ */
/* Card chrome — spotlight border (dark-bento) + click-to-open         */
/* ------------------------------------------------------------------ */

const SPOTLIGHT: Record<ThemeId, boolean> = {
  "dark-bento": true,
  "swiss-minimal": false,
  "neo-brutal": false,
};

function ProjectCard({
  project,
  onOpen,
  spotlights = false,
  brutal = false,
  children,
}: {
  project: Project;
  onOpen: () => void;
  spotlights: boolean;
  brutal: boolean;
  children: ReactNode;
}) {
  const interactive = {
    role: "button" as const,
    tabIndex: 0,
    "aria-label": `View ${project.name} details`,
    onClick: onOpen,
    onKeyDown: (e: KeyboardEvent<HTMLDivElement>) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        onOpen();
      }
    },
  };

  const body = (
    <div className="relative z-[2] flex flex-1 flex-col gap-3.5 p-4 md:p-[18px]">
      {/* meta row */}
      <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 sm:flex-1">
          <div className="flex items-center gap-2">
            <project.icon
              size={15}
              aria-hidden="true"
              className="shrink-0"
              style={{ color: "var(--accent-bright)" }}
            />
            <h2
              className="text-[15.5px] font-extrabold leading-tight tracking-[-0.01em]"
              style={{ color: "var(--text)" }}
            >
              {project.name}
            </h2>
          </div>
          <div
            className="mt-1 text-[12px] leading-snug"
            style={{ color: "var(--text-muted)" }}
          >
            {project.tagline}
          </div>
        </div>
        <span
          className="shrink-0 whitespace-nowrap px-2.5 py-1 font-mono tabular text-[9.5px] font-bold uppercase tracking-[0.04em]"
          style={{
            borderRadius: brutal ? 2 : 999,
            background: brutal
              ? "#bef264"
              : "color-mix(in srgb, var(--accent) 15%, transparent)",
            color: brutal ? "#09090b" : "var(--accent-bright)",
            border: "var(--border-w) solid var(--border)",
          }}
        >
          {project.tag}
        </span>
      </div>

      {/* live preview */}
      <div className="flex min-w-0 flex-1 items-start">{children}</div>

      {/* footer affordance */}
      <div
        className="flex flex-wrap items-center justify-between gap-2 pt-3"
        style={{ borderTop: "var(--border-w) solid var(--border)" }}
      >
        <span
          className="font-mono tabular text-[10.5px] font-semibold tracking-[0.04em]"
          style={{ color: "var(--text-muted)" }}
        >
          {project.tech[0]} · {project.delivery}
        </span>
        <span
          className="inline-flex items-center gap-1 text-[11.5px] font-bold"
          style={{ color: "var(--accent-bright)" }}
        >
          View case study <ArrowUpRight size={13} aria-hidden="true" />
        </span>
      </div>
    </div>
  );

  if (spotlights) {
    return (
      <SpotlightCard
        {...interactive}
        className="project-card flex h-full w-full cursor-pointer flex-col p-0 outline-none"
        theme="dark"
        spotlightColor="#38bdf8"
        intensity={0.2}
        borderGlow={0.7}
        proximity={120}
        style={
          {
            borderRadius: "var(--radius)",
            "--spotlight-card-surface": "#0e1015",
            "--spotlight-card-shadow": "0 20px 44px -26px rgba(0,0,0,0.8)",
          } as CSSProperties
        }
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-4 right-4 top-0 z-[3] h-px"
          style={{
            background:
              "linear-gradient(90deg, transparent, rgba(226,232,240,0.5), transparent)",
          }}
        />
        {body}
      </SpotlightCard>
    );
  }

  return (
    <div
      {...interactive}
      className="project-card relative flex h-full w-full cursor-pointer flex-col overflow-hidden outline-none"
      style={{
        borderRadius: brutal ? 2 : "var(--radius)",
        border: "var(--border-w) solid var(--border)",
        background: "var(--card)",
        boxShadow: "var(--shadow)",
        transition:
          "transform 240ms cubic-bezier(0.22,1,0.36,1), box-shadow 240ms ease, border-color 240ms ease",
      }}
    >
      {body}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */

export function Portfolio() {
  const { theme } = useThemeVibe();
  const spotlights = SPOTLIGHT[theme];
  const brutal = theme === "neo-brutal";
  const [activeId, setActiveId] = useState<ProjectId | null>(null);
  const activeProject = activeId ? PROJECTS.find((p) => p.id === activeId) ?? null : null;

  const open = (id: ProjectId) => setActiveId(id);
  const close = useCallback(() => setActiveId(null), []);
  const find = (id: ProjectId) => PROJECTS.find((p) => p.id === id)!;

  return (
    <section
      id="work"
      className="relative px-4 py-10 sm:px-5 md:py-16"
    >
      {/* Section header */}
      <div className="mx-auto mb-6 max-w-[980px] md:mb-8">
        <div className="max-w-[560px]">
          <div
            className="font-mono tabular text-[11px] font-bold uppercase tracking-[0.16em]"
            style={{ color: "var(--accent-bright)" }}
          >
            step-02 / live-work
          </div>
          <h1
            className="mt-2.5 text-[1.5rem] font-extrabold leading-[1.1] tracking-[-0.025em] md:text-[2.125rem]"
            style={{
              color: "var(--text)",
              fontFamily: "var(--font-display), var(--font-sans), system-ui",
            }}
          >
            Explore Live Work
          </h1>
          <p
            className="mt-2.5 text-[13.5px] leading-[1.6] md:text-[14px]"
            style={{ color: "var(--text-muted)" }}
          >
            Real builds — not templates. Tap any card for the problem solved,
            the stack, and delivery time.
          </p>
        </div>
      </div>

      {/* Bento grid: strict 1-col on mobile, 2-col on md+ */}
      <div className="mx-auto grid max-w-[980px] grid-cols-1 gap-3.5 md:grid-cols-2">
        {/* Flagship — full-width Aarogya healthcare demo */}
        <div className="min-w-0 md:col-span-2">
          <ProjectCard
            project={find("aarogya")}
            onOpen={() => open("aarogya")}
            spotlights={spotlights}
            brutal={brutal}
          >
            <AarogyaPreview />
          </ProjectCard>
        </div>

        <div className="flex min-w-0">
          <ProjectCard
            project={find("sahilimit")}
            onOpen={() => open("sahilimit")}
            spotlights={spotlights}
            brutal={brutal}
          >
            <SahiLimitPreview />
          </ProjectCard>
        </div>

        <div className="flex min-w-0">
          <ProjectCard
            project={find("uselo")}
            onOpen={() => open("uselo")}
            spotlights={spotlights}
            brutal={brutal}
          >
            <UseLoPreview />
          </ProjectCard>
        </div>

        <div className="min-w-0 md:col-span-2">
          <LocalCardWrap
            onOpen={() => open("local")}
            spotlights={spotlights}
            brutal={brutal}
          />
        </div>
      </div>

      <style>{`
        .project-card:hover {
          transform: translateY(-2px);
          box-shadow: var(--shadow-hover);
          border-color: color-mix(in srgb, var(--accent) 40%, var(--border));
        }
        .project-card:focus-visible {
          box-shadow: var(--shadow-hover), 0 0 0 3px color-mix(in srgb, var(--accent) 45%, transparent);
        }
        body[data-theme="neo-brutal"] .project-card {
          border-radius: 2px;
          box-shadow: var(--shadow);
        }
        body[data-theme="neo-brutal"] .project-card:hover {
          box-shadow: var(--shadow-hover);
          transform: translate(-1px, -1px);
          border-color: var(--border);
        }
      `}</style>

      <ProjectDrawer project={activeProject} open={activeId !== null} onClose={close} />
    </section>
  );
}

const TAB_SPRING = { type: "spring", stiffness: 420, damping: 32 } as const;

/* Local card — stateful preview with cleanly wrapping tabs */
function LocalCardWrap({
  onOpen,
  spotlights,
  brutal,
}: {
  onOpen: () => void;
  spotlights: boolean;
  brutal: boolean;
}) {
  const [tab, setTab] = useState<LocalTab>("dental");
  const prefersReducedMotion = useReducedMotion();
  const project = PROJECTS.find((p) => p.id === "local")!;
  return (
    <ProjectCard
      project={project}
      onOpen={onOpen}
      spotlights={spotlights}
      brutal={brutal}
    >
      <div
        className="flex w-full min-w-0 flex-col gap-2.5"
        style={{ opacity: 0, animation: "fade-in 420ms ease forwards" }}
      >
        <LayoutGroup id="portfolio-local-tabs">
          <div
            role="tablist"
            aria-label="Local business demo"
            className="inline-flex max-w-full flex-wrap items-center gap-0.5 self-start p-1 sm:gap-1"
            style={{
              borderRadius: brutal ? 2 : "var(--radius-sm)",
              background: "var(--card-2)",
              border: "var(--border-w) solid var(--border)",
            }}
          >
            {(["dental", "realestate", "coaching"] as const).map((t) => {
              const selected = tab === t;
              return (
                <button
                  key={t}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={(e) => {
                    e.stopPropagation();
                    setTab(t);
                  }}
                  className="relative min-h-[32px] cursor-pointer whitespace-nowrap border-0 bg-transparent px-2 py-1 text-[10.5px] font-bold transition-colors sm:px-3 sm:text-[11px]"
                  style={{
                    borderRadius: brutal ? 2 : "var(--radius-sm)",
                    color: selected ? "var(--accent-text)" : "var(--text-muted)",
                  }}
                >
                  {selected ? (
                    <motion.span
                      layoutId="cms-portfolio-local-tab"
                      transition={prefersReducedMotion ? { duration: 0 } : TAB_SPRING}
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{
                        borderRadius: brutal ? 2 : "var(--radius-sm)",
                        background: "var(--accent)",
                      }}
                    />
                  ) : null}
                  <span className="relative z-10">
                    {t === "dental"
                      ? "Dental Clinic"
                      : t === "realestate"
                        ? "Real Estate"
                        : "Coaching / Lawn"}
                  </span>
                </button>
              );
            })}
          </div>
        </LayoutGroup>
        <div className="w-full min-w-0">
          <LocalPreview tab={tab} />
        </div>
      </div>
    </ProjectCard>
  );
}
