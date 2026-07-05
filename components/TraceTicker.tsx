import { traceLog } from "@/lib/content";

/**
 * Ambient behavioral-trace ticker. Server component (no client JS needed —
 * the marquee is pure CSS, paused on hover, disabled under reduced motion).
 * The list is doubled so the -50% translate loops seamlessly.
 */
export default function TraceTicker() {
  const items = [...traceLog, ...traceLog];
  return (
    <div
      aria-hidden
      className="overflow-hidden border-y border-line bg-paper-deep py-2.5"
    >
      <div className="ticker-track flex w-max gap-10">
        {items.map((t, i) => (
          <span
            key={i}
            className="whitespace-nowrap font-mono text-[12px] tracking-[0.04em] text-ink-soft"
          >
            <span className="text-cobalt">▸</span> {t}
          </span>
        ))}
      </div>
    </div>
  );
}
