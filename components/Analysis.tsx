"use client";

import { motion, useReducedMotion } from "framer-motion";
import SectionHead from "./SectionHead";

/**
 * FIG. 1 & 2 — the analysis instruments.
 * Rule enforced here: charts of MEASURED results are tagged "measured";
 * anything without real run data behind it is tagged "illustrative"
 * and says so in the caption. Swap data-w values with real numbers
 * from the bake-off before shipping (see README).
 */

type Bar = { label: string; w: number; color: string; val: string };

const costBars: Bar[] = [
  { label: "frontier model (before)", w: 100, color: "#F87171", val: "100 (idx)" },
  { label: "tuned lightweight (after)", w: 20, color: "#4ADE80", val: "~20 (idx)" },
];

const evalBars: Bar[] = [
  { label: "completeness", w: 88, color: "#60A5FA", val: "·" },
  { label: "precision", w: 82, color: "#60A5FA", val: "·" },
  { label: "faithfulness", w: 91, color: "#60A5FA", val: "·" },
  { label: "specificity", w: 76, color: "#60A5FA", val: "·" },
  { label: "structural coherence", w: 85, color: "#60A5FA", val: "·" },
];

const dumbBars: Bar[] = [
  { label: "judgment updates", w: 60, color: "#A78BFA", val: "utilit." },
  { label: "judgment persists", w: 40, color: "#FBBF24", val: "intuit." },
  { label: "EN conviction, in HI", w: 4, color: "#F87171", val: "collapse" },
];

export default function Analysis() {
  return (
    <section id="analysis" className="mx-auto max-w-[900px] px-5 py-14">
      <SectionHead fig="FIG. 1–2 — ANALYSIS" title="Every claim, plotted" />
      <span className="mb-5 inline-block rotate-[-1deg] font-hand text-[22px] text-cobalt">
        measured results say so — illustrative ones confess it
      </span>

      <Panel
        title="cost_per_run.plot — OrgApp prompt-tuning experiment"
        tag="measured"
        bars={costBars}
        caption="# indexed cost per pipeline run. structure quality held across key metrics → demo became deployable."
      />
      <div className="grid gap-5 md:grid-cols-2">
        <Panel
          title="eval_framework.dims"
          tag="framework"
          bars={evalBars}
          caption="# quality dimensions I designed for LLM extraction. bar lengths illustrative — real bake-off data plugs in here."
        />
        <Panel
          title="dumbfounding.split — 7×12×2"
          tag="study"
          bars={dumbBars}
          caption="# utilitarian vs intuitive reasoners; one model's English conviction collapsed in Hindi. proportions illustrative."
        />
      </div>
    </section>
  );
}

function Panel({
  title,
  tag,
  bars,
  caption,
}: {
  title: string;
  tag: string;
  bars: Bar[];
  caption: string;
}) {
  const reduced = useReducedMotion();
  return (
    <div className="mb-5 overflow-hidden rounded-md border border-night-line bg-night-panel shadow-card">
      <div className="flex items-center justify-between border-b border-night-line px-4 py-2.5">
        <span className="font-mono text-[12px] text-night-soft">{title}</span>
        <span className="font-mono text-[12px] text-term-amber">{tag}</span>
      </div>
      <div className="px-4 pb-2 pt-4">
        {bars.map((b) => (
          <div
            key={b.label}
            className="mb-3 grid grid-cols-[minmax(90px,190px)_1fr_74px] items-center gap-3"
          >
            <span className="text-right font-mono text-[12px] text-night-soft">
              {b.label}
            </span>
            <div className="h-3.5 overflow-hidden rounded-sm border border-night-line bg-[#161B26]">
              <motion.div
                className="h-full rounded-sm"
                style={{ background: b.color }}
                initial={reduced ? { width: `${b.w}%` } : { width: 0 }}
                whileInView={{ width: `${b.w}%` }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 1.1, ease: [0.2, 0.7, 0.2, 1] }}
              />
            </div>
            <span className="font-mono text-[12px] text-[#C9D1E3]">{b.val}</span>
          </div>
        ))}
      </div>
      <div className="px-4 pb-3.5 font-mono text-[11.5px] tracking-[0.03em] text-night-soft">
        {caption}
      </div>
    </div>
  );
}
