"use client";

import { useState, useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { deposition } from "@/lib/content";

/**
 * The signature element (see DESIGN.md).
 * "mode-evidence" is set on <body> so the redline cascade can reach
 * any .claim/.correction pair anywhere on the page, not just the hero.
 */
export default function Hero() {
  const [evidence, setEvidence] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    document.body.classList.toggle("mode-evidence", evidence);
  }, [evidence]);

  const stagger = reduced
    ? {}
    : {
        initial: { opacity: 0, y: 18 },
        animate: { opacity: 1, y: 0 },
      };

  return (
    <header id="top" className="mx-auto max-w-[1060px] px-5 pb-16 pt-16 md:px-12 md:pt-24">
      <motion.p
        {...stagger}
        transition={{ duration: 0.5 }}
        className="mb-6 flex items-center gap-3 font-mono text-[12.5px] uppercase tracking-[0.14em] text-ink-soft before:h-px before:w-9 before:shrink-0 before:bg-redline before:content-['']"
      >
        Predoctoral Research Fellow · Stanford Graduate School of Business
      </motion.p>

      {/* Current-status badge — the researcher's "open to work" */}
      <motion.p
        {...stagger}
        transition={{ duration: 0.5, delay: reduced ? 0 : 0.04 }}
        className="mb-7 inline-flex flex-wrap items-center gap-x-2 border border-line bg-white px-3.5 py-2 font-mono text-[12px] tracking-[0.04em] text-ink shadow-card"
      >
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint opacity-60" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-mint" />
        </span>
        CURRENTLY — building OrgApp at Stanford GSB · applying to PhD programs,
        fall 2026 · open to research collaborations
      </motion.p>

      <motion.h1
        {...stagger}
        transition={{ duration: 0.6, delay: reduced ? 0 : 0.08 }}
        className="max-w-[18ch] font-display text-[clamp(38px,6.4vw,72px)] font-normal leading-[1.06] tracking-[-0.015em]"
      >
        Every résumé is a{" "}
        <em className="font-medium not-italic italic text-cobalt">self-report.</em>{" "}
        I study why you shouldn&rsquo;t trust one.
      </motion.h1>

      <motion.p
        {...stagger}
        transition={{ duration: 0.6, delay: reduced ? 0 : 0.16 }}
        className="mt-6 max-w-[56ch] text-[clamp(16px,1.6vw,19px)] font-light text-ink-soft"
      >
        My research runs on a single suspicion:{" "}
        <strong className="font-medium text-ink">
          people — and language models — are unreliable narrators of themselves.
        </strong>{" "}
        What they claim and what their behavioral traces reveal are two different
        datasets. I build the systems that read the second one. So it would be
        hypocritical to hand you a normal portfolio. Flip the switch.
      </motion.p>

      {/* The deposition card */}
      <motion.div
        {...stagger}
        transition={{ duration: 0.6, delay: reduced ? 0 : 0.26 }}
        className="mt-11 border border-line bg-white shadow-card"
      >
        <div className="flex flex-wrap items-center justify-between gap-3.5 border-b border-line px-5 py-4">
          <span className="font-mono text-xs uppercase tracking-[0.1em] text-ink-soft">
            Deposition of the candidate
          </span>
          <div
            role="group"
            aria-label="Narrator mode"
            className="inline-flex border border-ink bg-paper"
          >
            <ModeButton active={!evidence} onClick={() => setEvidence(false)}>
              Self-report
            </ModeButton>
            <ModeButton active={evidence} onClick={() => setEvidence(true)}>
              Behavioral record
            </ModeButton>
          </div>
        </div>

        <div className="px-6 py-7 font-display text-[clamp(19px,2.3vw,24px)] font-light leading-[1.75] md:px-10 md:py-9">
          {deposition.map((d, i) => (
            <span key={i}>
              <span className="claim">{d.claim}</span>
              <span className="correction">
                {" "}
                {d.correction}
                <span className="ml-1 align-super font-mono text-[0.5em] font-medium not-italic tracking-[0.06em] text-cobalt">
                  [{d.cite}]
                </span>
              </span>{" "}
            </span>
          ))}
        </div>

        <div className="border-t border-dashed border-line px-5 py-3 font-mono text-xs tracking-[0.03em] text-ink-soft">
          <span className="text-redline">●</span> REC — every strikethrough above
          is backed by an exhibit below. Cross-examine freely.
        </div>
      </motion.div>
    </header>
  );
}

function ModeButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`px-4 py-2 font-mono text-[12.5px] uppercase tracking-[0.05em] transition-colors ${
        active ? "bg-ink text-paper" : "bg-transparent text-ink-soft"
      }`}
    >
      {children}
    </button>
  );
}
