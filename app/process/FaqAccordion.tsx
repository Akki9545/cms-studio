"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { FAQ_ITEMS } from "@/config/faqs";

/* ------------------------------------------------------------------ */
/* FAQ Accordion — shown below HowWeWork on /process                   */
/* Uses existing theme CSS variables so dark-bento, swiss-minimal,     */
/* and neo-brutal stay native without touching globals.css.            */
/* ------------------------------------------------------------------ */

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const prefersReducedMotion = useReducedMotion();

  const toggle = (idx: number) => {
    setOpenIndex((cur) => (cur === idx ? null : idx));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative px-4 pb-10 pt-2 sm:px-5 md:pb-16 md:pt-4"
    >
      <style>{`
        .faq-item {
          transition: border-color 200ms ease, box-shadow 200ms ease;
        }
        .faq-item:hover {
          border-color: color-mix(in srgb, var(--accent) 40%, var(--border));
          box-shadow: var(--shadow-hover);
        }
        body[data-theme="neo-brutal"] .faq-item:hover {
          border-color: var(--border);
        }
        .faq-trigger:focus-visible {
          outline: 2px solid var(--accent);
          outline-offset: -2px;
        }
      `}</style>

      {/* Section header */}
      <div className="mx-auto mb-6 max-w-[980px] text-center md:mb-8">
        <div
          className="font-mono tabular text-[11px] font-bold uppercase tracking-[0.16em]"
          style={{ color: "var(--accent-bright)" }}
        >
          step-05 / quick-answers
        </div>
        <h2
          id="faq-heading"
          className="mt-2.5 text-[1.5rem] font-extrabold leading-[1.1] tracking-[-0.025em] md:text-[2.125rem]"
          style={{
            color: "var(--text)",
            fontFamily: "var(--font-display), var(--font-sans), system-ui",
          }}
        >
          Frequently Asked{" "}
          <span style={{ color: "var(--accent-bright)" }}>Questions</span>
        </h2>
        <p
          className="mx-auto mt-2.5 max-w-[540px] text-[13.5px] leading-[1.6] md:text-[14px]"
          style={{ color: "var(--text-muted)" }}
        >
          Straight answers on payments, ownership, delivery timelines, and
          local support before you commit.
        </p>
      </div>

      {/* Accordion stack */}
      <div className="mx-auto flex max-w-[980px] flex-col gap-3">
        {FAQ_ITEMS.map((item, idx) => {
          const isOpen = openIndex === idx;
          const triggerId = `faq-trigger-${item.id}`;
          const panelId = `faq-panel-${item.id}`;

          return (
            <div
              key={item.id}
              className="faq-item"
              style={{
                borderRadius: "var(--radius)",
                border:
                  "var(--border-w) solid " +
                  (isOpen ? "var(--accent)" : "var(--border)"),
                background: "var(--card)",
                boxShadow: "var(--shadow)",
              }}
            >
              <h3 className="m-0">
                <button
                  id={triggerId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggle(idx)}
                  className="faq-trigger flex min-h-[56px] w-full cursor-pointer items-center justify-between gap-3 border-0 bg-transparent px-4 py-3.5 text-left md:px-6 md:py-4"
                  style={{ borderRadius: "var(--radius)" }}
                >
                  <span className="flex min-w-0 items-baseline gap-3">
                    <span
                      className="shrink-0 font-mono tabular text-[11px] font-bold tracking-[0.08em]"
                      style={{ color: "var(--accent-bright)" }}
                    >
                      {item.index}
                    </span>
                    <span
                      className="text-[14.5px] font-bold leading-snug tracking-[-0.01em] md:text-[15.5px]"
                      style={{ color: "var(--text)" }}
                    >
                      {item.question}
                    </span>
                  </span>

                  <span
                    aria-hidden="true"
                    className="flex h-7 w-7 shrink-0 items-center justify-center transition-transform duration-200"
                    style={{
                      borderRadius: "var(--radius-sm)",
                      background: isOpen
                        ? "color-mix(in srgb, var(--accent) 16%, transparent)"
                        : "var(--card-2)",
                      color: isOpen ? "var(--accent-bright)" : "var(--text-muted)",
                      transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                    }}
                  >
                    <ChevronDown size={16} strokeWidth={2.25} />
                  </span>
                </button>
              </h3>

              <AnimatePresence initial={false}>
                {isOpen ? (
                  <motion.div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    initial={
                      prefersReducedMotion
                        ? false
                        : { height: 0, opacity: 0 }
                    }
                    animate={{ height: "auto", opacity: 1 }}
                    exit={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { height: 0, opacity: 0 }
                    }
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.22,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="overflow-hidden"
                  >
                    <div
                      className="px-4 pb-4 pt-3 text-[13.5px] leading-[1.6] md:px-6 md:pb-5 md:pl-[58px] md:text-[14px]"
                      style={{
                        color: "var(--text-muted)",
                        borderTop: "var(--border-w) solid var(--border)",
                      }}
                    >
                      {item.answer}
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
