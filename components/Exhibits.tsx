"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { exhibits, type Exhibit } from "@/lib/content";
import Reveal from "./Reveal";

export default function Exhibits() {
  return (
    <section id="evidence" className="mx-auto max-w-[1060px] px-5 py-16 md:px-12 md:py-24">
      <Reveal>
        <div className="mb-3.5 flex flex-wrap items-baseline gap-4">
          <span className="font-mono text-[12.5px] uppercase tracking-[0.14em] text-redline">
            01 — The evidence
          </span>
          <h2 className="font-display text-[clamp(28px,4vw,44px)] leading-[1.1] tracking-[-0.01em]">
            Three case files
          </h2>
        </div>
        <p className="mb-10 max-w-[62ch] font-light text-ink-soft">
          One research question, tested on three narrators:{" "}
          <strong className="font-medium text-ink">organizations</strong>,{" "}
          <strong className="font-medium text-ink">language models</strong>, and{" "}
          <strong className="font-medium text-ink">moral reasoners</strong>. Each
          file opens.
        </p>
      </Reveal>

      <Reveal>
        <div className="border-b border-ink">
          {exhibits.map((ex) => (
            <ExhibitRow key={ex.id} ex={ex} />
          ))}
        </div>
      </Reveal>
    </section>
  );
}

function ExhibitRow({ ex }: { ex: Exhibit }) {
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();
  const panelId = `panel-${ex.id.replace(/\s/g, "-")}`;

  return (
    <article className="border-t border-ink">
      <button
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        className="grid w-full grid-cols-[1fr_auto] items-baseline gap-5 px-1.5 py-6 text-left hover:bg-marker/15 md:grid-cols-[110px_1fr_auto]"
      >
        <span className="col-span-2 font-mono text-[12.5px] tracking-[0.1em] text-cobalt md:col-span-1">
          {ex.id}
        </span>
        <span className="font-display text-[clamp(20px,2.6vw,27px)] font-medium leading-[1.25]">
          {ex.title}
          <small className="mt-1 block font-body text-sm font-light text-ink-soft">
            {ex.subtitle}
          </small>
        </span>
        <motion.span
          aria-hidden
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: reduced ? 0 : 0.25 }}
          className="font-mono text-xl text-ink-soft"
        >
          +
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            initial={reduced ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduced ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="grid gap-9 px-1.5 pb-8 md:grid-cols-[1.5fr_1fr] md:pl-[132px]">
              <div>
                <p className="mb-3.5 font-light text-ink-soft">{ex.body[0]}</p>
                <div className="my-4 border-l-[3px] border-marker bg-marker-soft px-4 py-3.5 font-display text-lg italic leading-normal">
                  {ex.finding}
                </div>
                <p className="font-light text-ink-soft">{ex.body[1]}</p>
                <Link
                  href={`/evidence/${ex.slug}`}
                  className="mt-2 inline-block border border-ink bg-paper px-4 py-2 font-mono text-[12.5px] uppercase tracking-[0.06em] text-ink no-underline transition-colors hover:bg-ink hover:text-paper"
                >
                  Open full case file →
                </Link>
              </div>
              <aside>
                <h4 className="mb-2.5 font-mono text-[11.5px] font-medium uppercase tracking-[0.12em] text-redline">
                  Chain of custody
                </h4>
                <ul>
                  {ex.custody.map((c) => (
                    <li
                      key={c.k}
                      className="border-b border-dashed border-line py-1.5 font-mono text-[13px]"
                    >
                      {c.k} <span className="text-ink-soft">— {c.v}</span>
                    </li>
                  ))}
                </ul>
              </aside>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
}
