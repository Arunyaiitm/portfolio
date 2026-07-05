/**
 * Quiet credibility strip — the researcher's equivalent of a client-logo wall.
 * Text-only on purpose: institution wordmarks have licensing baggage, and
 * mono type keeps it evidentiary rather than promotional.
 */
const institutions = [
  "Stanford GSB",
  "Google DeepMind",
  "IIT Bhilai",
  "Grand Finalist — HAI × Google DeepMind Grand Challenge",
];

export default function ProofStrip() {
  return (
    <div className="mx-auto max-w-[1060px] px-5 pb-2 pt-10 md:px-12">
      <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-soft">
        Institutions on record
      </p>
      <ul className="flex flex-wrap items-center gap-x-8 gap-y-2">
        {institutions.map((name) => (
          <li
            key={name}
            className="font-display text-[17px] font-medium tracking-[0.01em] text-ink/80"
          >
            {name}
          </li>
        ))}
      </ul>
    </div>
  );
}
