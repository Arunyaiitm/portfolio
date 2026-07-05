import { record, offRecord, site } from "@/lib/content";
import Reveal from "./Reveal";

export function Record() {
  return (
    <section id="record" className="mx-auto max-w-[1060px] px-5 py-16 md:px-12 md:py-24">
      <Reveal>
        <div className="mb-3.5 flex flex-wrap items-baseline gap-4">
          <span className="font-mono text-[12.5px] uppercase tracking-[0.14em] text-redline">
            03 — The record
          </span>
          <h2 className="font-display text-[clamp(28px,4vw,44px)] leading-[1.1] tracking-[-0.01em]">
            Chronology of the accused
          </h2>
        </div>
        <p className="mb-10 max-w-[62ch] font-light text-ink-soft">
          A timeline is the one part of a résumé that&rsquo;s genuinely behavioral.
          Order is evidence here.
        </p>
        <div>
          {record.map((r, i) => (
            <div
              key={r.title}
              className={`grid gap-1.5 border-t border-dashed border-line py-6 md:grid-cols-[150px_1fr] md:gap-7 ${
                i === record.length - 1 ? "border-b" : ""
              }`}
            >
              <div className="pt-1 font-mono text-[13px] tracking-[0.05em] text-redline">
                {r.when}
              </div>
              <div>
                <h3 className="mb-1.5 font-display text-[22px] font-medium">{r.title}</h3>
                <p className="max-w-[64ch] font-light text-ink-soft">{r.body}</p>
              </div>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

export function OffRecord() {
  return (
    <section id="offrecord" className="mx-auto max-w-[1060px] px-5 py-16 md:px-12 md:py-24">
      <Reveal>
        <div className="mb-3.5 flex flex-wrap items-baseline gap-4">
          <span className="font-mono text-[12.5px] uppercase tracking-[0.14em] text-redline">
            04 — Off the record
          </span>
          <h2 className="font-display text-[clamp(28px,4vw,44px)] leading-[1.1] tracking-[-0.01em]">
            Cross-examination of the personality
          </h2>
        </div>
        <p className="mb-10 max-w-[62ch] font-light text-ink-soft">
          In the interest of full disclosure, the method applies to me too.
        </p>

        <div className="border border-ink bg-white shadow-card">
          <div className="grid grid-cols-1 bg-paper-deep sm:grid-cols-2">
            <div className="px-6 py-3 font-mono text-[11.5px] uppercase tracking-[0.12em] text-ink-soft">
              Self-report
            </div>
            <div className="hidden px-6 py-3 font-mono text-[11.5px] uppercase tracking-[0.12em] text-ink-soft sm:block">
              Behavioral record
            </div>
          </div>
          {offRecord.map((row, i) => (
            <div
              key={i}
              className="grid grid-cols-1 border-t border-line sm:grid-cols-2"
            >
              <div className="border-b border-dashed border-line px-6 py-5 font-display text-[19px] font-light italic sm:border-b-0 sm:border-r sm:border-solid">
                {row.say}
              </div>
              <div className="px-6 py-5 text-[15px] font-light text-ink-soft">
                {row.doo}
              </div>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

export function Footer() {
  return (
    <footer id="contact" className="border-t border-ink pb-20 pt-16">
      <div className="mx-auto max-w-[1060px] px-5 md:px-12">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-8">
            <div>
              <h2 className="max-w-[16ch] font-display text-[clamp(28px,4vw,44px)] leading-[1.1] tracking-[-0.01em]">
                The record is open for{" "}
                <em className="text-cobalt">cross-examination.</em>
              </h2>
              <p className="mt-3.5 max-w-[46ch] font-light text-ink-soft">
                If you&rsquo;re hiring, collaborating, or admitting PhD students who
                read behavioral traces for a living — the fastest way to verify any
                claim on this page is to talk to me.
              </p>
            </div>
            <ul className="space-y-2.5 text-left sm:text-right">
              <li>
                <a href={`mailto:${site.email}`} className="font-mono text-[13.5px] tracking-[0.05em]">
                  {site.email}
                </a>
              </li>
              <li>
                <a href={site.github} className="font-mono text-[13.5px] tracking-[0.05em]">
                  GitHub
                </a>
              </li>
              <li>
                <a href={site.linkedin} className="font-mono text-[13.5px] tracking-[0.05em]">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href={site.scholar} className="font-mono text-[13.5px] tracking-[0.05em]">
                  Google Scholar
                </a>
              </li>
            </ul>
          </div>
          <div className="mt-14 flex flex-wrap justify-between gap-4 font-mono text-[11.5px] tracking-[0.05em] text-ink-soft">
            <span>© 2026 {site.name} · Designed as evidence, not as advertisement.</span>
            <span>No org charts were trusted in the making of this site.</span>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
