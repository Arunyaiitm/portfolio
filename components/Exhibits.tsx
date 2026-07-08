import Link from "next/link";
import { exhibits } from "@/lib/content";
import SectionHead from "./SectionHead";
import Reveal from "./Reveal";

/** Notebook entries: each case file as a taped card, opening to its full page. */
export default function Exhibits() {
  return (
    <section id="evidence" className="mx-auto max-w-[900px] px-5 py-14">
      <Reveal>
        <SectionHead fig="ENTRIES" title="The case files" />
        <span className="mb-6 inline-block rotate-[-1deg] font-hand text-[22px] text-cobalt">
          one question, three narrators: organizations, LLMs, moral reasoners
        </span>
      </Reveal>
      {exhibits.map((ex, i) => (
        <Reveal key={ex.id}>
          <article
            className={`tape-card ${i % 2 ? "tape-r" : ""} mb-7 border border-line bg-white/75 px-6 py-6 shadow-card md:px-7`}
          >
            <div className="mb-2 font-mono text-[12px] uppercase tracking-[0.1em] text-ink-soft">
              {ex.id} · {ex.subtitle}
            </div>
            <h3 className="mb-2 font-display text-[23px] font-semibold">
              {ex.title}
            </h3>
            <p className="mb-3 max-w-[66ch] font-light text-ink-soft">
              {ex.body[0]}
            </p>
            <div className="mb-4 max-w-[62ch] border-l-[3px] border-redline py-1.5 pl-3.5 italic">
              <span className="mr-1 font-hand text-[22px] not-italic text-redline">
                Result →
              </span>
              {ex.finding}
            </div>
            <Link
              href={`/evidence/${ex.slug}`}
              className="inline-block border border-ink bg-paper px-4 py-2 font-mono text-[12.5px] uppercase tracking-[0.06em] text-ink no-underline transition-colors hover:bg-ink hover:text-paper"
            >
              Open full case file →
            </Link>
          </article>
        </Reveal>
      ))}
    </section>
  );
}
