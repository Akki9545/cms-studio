/* ------------------------------------------------------------------ */
/* 3-Step Process — How We Work                                       */
/* ------------------------------------------------------------------ */

const STEPS = [
  {
    num: "01",
    title: "Free Sample Demo",
    body: "We build a working preview tailored to your business before you pay a rupee.",
  },
  {
    num: "02",
    title: "Fast 3–5 Day Build",
    body: "Clean, custom code built for speed on Indian mobile networks.",
  },
  {
    num: "03",
    title: "Live Launch & Local Support",
    body: "Complete setup with direct WhatsApp and Nagpur-based support.",
  },
] as const;

export function HowWeWork() {
  return (
    <section
      id="process"
      className="relative px-4 py-10 sm:px-5 md:py-16"
    >
      <style>{`
        .hww-card:hover {
          transform: translateY(-2px);
          box-shadow: var(--shadow-hover);
          border-color: color-mix(in srgb, var(--accent) 40%, var(--border));
        }
        body[data-theme="neo-brutal"] .hww-card:hover {
          transform: translate(-1px, -1px);
          box-shadow: var(--shadow-hover);
          border-color: var(--border);
        }
      `}</style>

      {/* Section header */}
      <div className="mx-auto mb-6 max-w-[980px] text-center md:mb-8">
        <div
          className="font-mono tabular text-[11px] font-bold uppercase tracking-[0.16em]"
          style={{ color: "var(--accent-bright)" }}
        >
          step-04 / how-we-work
        </div>
        <h1
          className="mt-2.5 text-[1.5rem] font-extrabold leading-[1.1] tracking-[-0.025em] md:text-[2.125rem]"
          style={{
            color: "var(--text)",
            fontFamily: "var(--font-display), var(--font-sans), system-ui",
          }}
        >
          How We Work —{" "}
          <span style={{ color: "var(--accent-bright)" }}>Three Steps, Zero Guesswork</span>
        </h1>
        <p
          className="mx-auto mt-2.5 max-w-[540px] text-[13.5px] leading-[1.6] md:text-[14px]"
          style={{ color: "var(--text-muted)" }}
        >
          Demo first. You approve what you&apos;ve actually seen, and we move fast
          from there — live in days, not months.
        </p>
      </div>

      {/* 1 col on mobile, 3 cols on md+ */}
      <div className="mx-auto grid max-w-[980px] grid-cols-1 gap-3.5 md:grid-cols-3">
        {STEPS.map((step) => (
          <div
            key={step.num}
            className="hww-card flex min-w-0 flex-col gap-2 p-4 md:p-6"
            style={{
              borderRadius: "var(--radius)",
              border: "var(--border-w) solid var(--border)",
              background: "var(--card)",
              boxShadow: "var(--shadow)",
              transition:
                "transform 240ms cubic-bezier(0.22,1,0.36,1), box-shadow 240ms ease, border-color 240ms ease",
            }}
          >
            <span
              aria-hidden="true"
              className="font-mono tabular text-[38px] font-extrabold leading-none tracking-[-0.04em] md:text-[48px]"
              style={{
                color: "color-mix(in srgb, var(--accent) 45%, var(--text-muted))",
              }}
            >
              {step.num}
            </span>
            <h2
              className="m-0 text-[15.5px] font-extrabold tracking-[-0.01em] md:text-[16px]"
              style={{ color: "var(--text)" }}
            >
              {step.title}
            </h2>
            <p
              className="m-0 flex-1 text-[13px] leading-[1.55]"
              style={{ color: "var(--text-muted)" }}
            >
              {step.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
