"use client";

import { motion, useReducedMotion } from "framer-motion";
import Deposition from "./Deposition";

/**
 * Notebook masthead + the terminal "behavioral_record.log" instrument.
 * The log replaces the old toggle as the signature: the résumé as trace events.
 */
export default function Hero() {
  const reduced = useReducedMotion();
  const stagger = reduced
    ? {}
    : { initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 } };

  return (
    <header id="top" className="mx-auto max-w-[900px] px-5 pb-8 pt-14 md:pt-20">
      {/* notebook head rule */}
      <motion.div
        {...stagger}
        transition={{ duration: 0.5 }}
        className="mb-8 flex flex-wrap justify-between gap-2 border-b-2 border-ink pb-2.5 font-mono text-[12.5px] tracking-[0.08em] text-ink-soft"
      >
        <span>FIELD NOTEBOOK № 3 — ANANYA (STANFORD GSB)</span>
        <span>SUBJECT: UNRELIABLE NARRATORS</span>
      </motion.div>

      <motion.h1
        {...stagger}
        transition={{ duration: 0.6, delay: reduced ? 0 : 0.08 }}
        className="max-w-[22ch] font-display text-[clamp(30px,5.2vw,52px)] font-semibold leading-[1.15]"
      >
        Research notes on why <mark className="hl">self-reports lie</mark> — and
        how to read behavior instead.
      </motion.h1>

      <motion.span
        {...stagger}
        transition={{ duration: 0.6, delay: reduced ? 0 : 0.14 }}
        className="mt-3 inline-block rotate-[-2deg] font-hand text-2xl text-cobalt"
      >
        ← the through-line of everything below!
      </motion.span>

      <motion.p
        {...stagger}
        transition={{ duration: 0.6, delay: reduced ? 0 : 0.2 }}
        className="mt-4 max-w-[62ch] font-light text-ink-soft"
      >
        <strong className="font-semibold text-ink">
          Predoctoral Research Fellow, Stanford GSB. Previously Google DeepMind;
          CS from IIT Bhilai.
        </strong>{" "}
        Running entries: organizations studied through their message traces,
        language models interrogated past their own justifications, and the
        instruments built to do both.
      </motion.p>

      <motion.p
        {...stagger}
        transition={{ duration: 0.5, delay: reduced ? 0 : 0.26 }}
        className="mt-5 inline-flex flex-wrap items-center gap-x-2 border border-line bg-white/80 px-3.5 py-2 font-mono text-[12px] tracking-[0.04em] text-ink shadow-card"
      >
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint opacity-60" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-mint" />
        </span>
        CURRENTLY — building OrgApp at Stanford GSB · applying to PhD programs,
        fall 2026 · open to research collaborations
      </motion.p>

      {/* the terminal instrument, taped into the notebook */}
      <motion.div
        {...stagger}
        transition={{ duration: 0.6, delay: reduced ? 0 : 0.34 }}
        className="tape-card mt-10 overflow-hidden rounded-md border border-night-line bg-night-panel shadow-card"
      >
        <div className="flex items-center justify-between border-b border-night-line px-4 py-2.5">
          <span className="flex items-center gap-1.5">
            <i className="h-2 w-2 rounded-full bg-term-red" />
            <i className="h-2 w-2 rounded-full bg-term-amber" />
            <i className="h-2 w-2 rounded-full bg-term-green" />
            <span className="ml-2 font-mono text-[12px] text-night-soft">
              behavioral_record.log — streaming
            </span>
          </span>
          <span className="font-mono text-[12px] text-term-amber">live</span>
        </div>
        <pre className="overflow-x-auto px-4 py-4 font-mono text-[13px] leading-[1.9] text-[#C9D1E3]">
          <span className="text-night-soft"># the résumé, as trace events</span>{"\n"}
          <span className="text-term-green">[OK]</span>   pipeline v4 run complete            <span className="text-night-soft"># 0 schema violations</span>{"\n"}
          <span className="text-term-green">[OK]</span>   cost_per_run <span className="text-term-blue">-80%</span>                  <span className="text-night-soft"># prompt-tuning vs frontier model</span>{"\n"}
          <span className="text-term-green">[OK]</span>   de-identification pass              <span className="text-night-soft"># Presidio + per-tenant KMS</span>{"\n"}
          <span className="text-term-amber">[EXP]</span>  7 models × 12 scenarios × 2 langs   <span className="text-night-soft"># moral dumbfounding study</span>{"\n"}
          <span className="text-term-green">[OK]</span>   paper → preprint register           <span className="text-night-soft"># agency collapse / Homo Heroicus</span>{"\n"}
          <span className="text-term-red">[!!]</span>   org_chart.pdf                       <span className="text-night-soft"># untrusted source, ignored</span>
        </pre>
      </motion.div>

      <motion.div
        {...stagger}
        transition={{ duration: 0.6, delay: reduced ? 0 : 0.42 }}
      >
        <Deposition />
      </motion.div>
    </header>
  );
}
