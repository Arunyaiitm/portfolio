import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Nav from "@/components/Nav";
import { Footer } from "@/components/Sections";
import ArchitectureDiagram from "@/components/ArchitectureDiagram";
import { cases, getCase } from "@/lib/cases";

export function generateStaticParams() {
  return cases.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const c = getCase(params.slug);
  if (!c) return {};
  return {
    title: `${c.id}: ${c.title} — Ananya`,
    description: c.brief,
  };
}

export default function CasePage({ params }: { params: { slug: string } }) {
  const c = getCase(params.slug);
  if (!c) notFound();

  const i = cases.findIndex((x) => x.slug === c.slug);
  const prev = cases[(i - 1 + cases.length) % cases.length];
  const next = cases[(i + 1) % cases.length];

  return (
    <>
      <Nav />
      <main className="mx-auto max-w-[1060px] px-5 md:px-12">
        {/* Case header */}
        <header className="border-b border-ink pb-10 pt-14 md:pt-20">
          <Link
            href="/#evidence"
            className="font-mono text-[12.5px] uppercase tracking-[0.1em] text-ink-soft no-underline hover:text-ink"
          >
            ← All evidence
          </Link>
          <p className="mb-3 mt-8 font-mono text-[12.5px] tracking-[0.14em] text-cobalt">
            {c.id}
          </p>
          <h1 className="max-w-[22ch] font-display text-[clamp(32px,5vw,56px)] font-normal leading-[1.08] tracking-[-0.015em]">
            {c.title}
          </h1>
          <p className="mt-3 font-light text-ink-soft">{c.subtitle}</p>
          <p className="mt-5 inline-block border border-line bg-marker-soft px-3 py-1.5 font-mono text-[12px] tracking-[0.05em]">
            STATUS — {c.status}
          </p>
        </header>

        {/* Brief + facts */}
        <div className="grid gap-10 border-b border-dashed border-line py-10 md:grid-cols-[1.5fr_1fr]">
          <p className="font-display text-[clamp(19px,2.2vw,23px)] font-light leading-[1.7]">
            {c.brief}
          </p>
          <aside>
            <h2 className="mb-2.5 font-mono text-[11.5px] font-medium uppercase tracking-[0.12em] text-redline">
              Case facts
            </h2>
            <ul>
              {c.facts.map((f) => (
                <li
                  key={f.k}
                  className="border-b border-dashed border-line py-1.5 font-mono text-[13px]"
                >
                  {f.k} <span className="text-ink-soft">— {f.v}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>

        {/* Architecture diagram (OrgApp only) */}
        {c.hasArchitecture && <ArchitectureDiagram />}

        {/* Narrative sections */}
        <div className="py-4">
          {c.sections.map((s, idx) => (
            <section
              key={idx}
              className="grid gap-6 border-b border-dashed border-line py-10 last:border-b-0 md:grid-cols-[200px_1fr] md:gap-10"
            >
              <div className="pt-1 font-mono text-[12px] uppercase tracking-[0.12em] text-redline">
                {String(idx + 1).padStart(2, "0")} — {s.kicker}
              </div>
              <div>
                <h2 className="mb-4 font-display text-[clamp(22px,3vw,30px)] font-medium leading-[1.2]">
                  {s.heading}
                </h2>
                {s.paras.map((p, pi) => (
                  <p key={pi} className="mb-4 max-w-[68ch] font-light text-ink-soft">
                    {p}
                  </p>
                ))}
                {s.pull && (
                  <div className="mt-5 max-w-[60ch] border-l-[3px] border-marker bg-marker-soft px-4 py-3.5 font-display text-lg italic leading-normal">
                    {s.pull}
                  </div>
                )}
              </div>
            </section>
          ))}
        </div>

        {/* Prev / next */}
        <nav
          aria-label="Case navigation"
          className="mb-20 grid gap-4 border-t border-ink pt-8 sm:grid-cols-2"
        >
          <Link
            href={`/evidence/${prev.slug}`}
            className="group border border-line bg-white p-5 no-underline shadow-card"
          >
            <span className="font-mono text-[11.5px] uppercase tracking-[0.12em] text-ink-soft">
              ← Previous file
            </span>
            <span className="mt-1.5 block font-display text-lg font-medium text-ink group-hover:text-cobalt">
              {prev.id}: {prev.title.split(" — ")[0]}
            </span>
          </Link>
          <Link
            href={`/evidence/${next.slug}`}
            className="group border border-line bg-white p-5 text-right no-underline shadow-card"
          >
            <span className="font-mono text-[11.5px] uppercase tracking-[0.12em] text-ink-soft">
              Next file →
            </span>
            <span className="mt-1.5 block font-display text-lg font-medium text-ink group-hover:text-cobalt">
              {next.id}: {next.title.split(" — ")[0]}
            </span>
          </Link>
        </nav>
      </main>
      <Footer />
    </>
  );
}
