"use client";

import { useState, useEffect } from "react";
import { deposition } from "@/lib/content";

/**
 * The signature element, back by request: flip the switch and every
 * self-report claim gets red-pencilled, replaced by tape-highlighted
 * behavioral evidence with exhibit citations.
 * Sets a class on <body> so claim/correction pairs anywhere on the
 * page redline together.
 */
export default function Deposition() {
  const [evidence, setEvidence] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("mode-evidence", evidence);
    return () => document.body.classList.remove("mode-evidence");
  }, [evidence]);

  return (
    <div className="tape-card tape-r mt-9 border border-line bg-white/85 shadow-card">
      <div className="flex flex-wrap items-center justify-between gap-3.5 border-b border-line px-5 py-3.5">
        <span className="font-mono text-[12px] uppercase tracking-[0.1em] text-ink-soft">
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

      <div className="px-6 py-6 font-display text-[clamp(18px,2.1vw,22px)] font-normal leading-[1.8] md:px-8 md:py-7">
        {deposition.map((d, i) => (
          <span key={i}>
            <span className="claim">{d.claim}</span>
            <span className="correction">
              {" "}
              {d.correction}
              <span className="ml-1 align-super font-mono text-[0.52em] font-medium not-italic tracking-[0.06em] text-cobalt">
                [{d.cite}]
              </span>
            </span>{" "}
          </span>
        ))}
      </div>

      <div className="border-t border-dashed border-line px-5 py-2.5 font-mono text-[11.5px] tracking-[0.03em] text-ink-soft">
        <span className="text-redline">●</span> REC — every strikethrough is
        backed by an entry below. Cross-examine freely.
      </div>
    </div>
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
      className={`px-3.5 py-1.5 font-mono text-[12px] uppercase tracking-[0.05em] transition-colors ${
        active ? "bg-ink text-paper" : "bg-transparent text-ink-soft"
      }`}
    >
      {children}
    </button>
  );
}
