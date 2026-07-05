/**
 * OrgApp pipeline architecture, drawn in the site's design language.
 * Server component — pure SVG, no client JS.
 */
export default function ArchitectureDiagram() {
  const box =
    "fill-white stroke-[#181E33]" as const;
  return (
    <figure className="border-b border-dashed border-line py-10">
      <figcaption className="mb-4 font-mono text-[11.5px] font-medium uppercase tracking-[0.12em] text-redline">
        Pipeline architecture — data flow
      </figcaption>
      <div className="overflow-x-auto border border-line bg-white p-4 shadow-card">
        <svg
          viewBox="0 0 920 240"
          role="img"
          aria-label="OrgApp architecture: communication sources flow through de-identification into the agentic extraction pipeline, producing an org map, with an evaluation harness measuring pipeline output"
          className="min-w-[760px]"
        >
          {/* arrows */}
          <defs>
            <marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#181E33" />
            </marker>
          </defs>

          {/* Sources */}
          <rect x="10" y="30" width="150" height="52" className={box} strokeWidth="1.5" />
          <text x="85" y="52" textAnchor="middle" fontSize="13" fontFamily="'Spline Sans Mono', monospace" fill="#181E33">Slack traces</text>
          <text x="85" y="70" textAnchor="middle" fontSize="11" fontFamily="'Spline Sans', sans-serif" fill="#555E7A">messages · threads</text>

          <rect x="10" y="120" width="150" height="52" className={box} strokeWidth="1.5" />
          <text x="85" y="142" textAnchor="middle" fontSize="13" fontFamily="'Spline Sans Mono', monospace" fill="#181E33">Meeting notes</text>
          <text x="85" y="160" textAnchor="middle" fontSize="11" fontFamily="'Spline Sans', sans-serif" fill="#555E7A">transcripts</text>

          {/* De-identification */}
          <rect x="230" y="72" width="170" height="60" fill="#FFF3B8" stroke="#181E33" strokeWidth="1.5" />
          <text x="315" y="97" textAnchor="middle" fontSize="13" fontFamily="'Spline Sans Mono', monospace" fill="#181E33">De-identification</text>
          <text x="315" y="115" textAnchor="middle" fontSize="11" fontFamily="'Spline Sans', sans-serif" fill="#555E7A">Presidio · per-tenant KMS</text>

          {/* Pipeline */}
          <rect x="470" y="72" width="180" height="60" className={box} strokeWidth="1.5" />
          <text x="560" y="97" textAnchor="middle" fontSize="13" fontFamily="'Spline Sans Mono', monospace" fill="#181E33">Agentic pipeline</text>
          <text x="560" y="115" textAnchor="middle" fontSize="11" fontFamily="'Spline Sans', sans-serif" fill="#555E7A">classify → cluster → tree</text>

          {/* Org map */}
          <rect x="720" y="72" width="180" height="60" fill="#181E33" stroke="#181E33" strokeWidth="1.5" />
          <text x="810" y="97" textAnchor="middle" fontSize="13" fontFamily="'Spline Sans Mono', monospace" fill="#F9F8F3">Org map</text>
          <text x="810" y="115" textAnchor="middle" fontSize="11" fontFamily="'Spline Sans', sans-serif" fill="#A8AFC6">workstreams · decisions · ties</text>

          {/* Eval harness */}
          <rect x="470" y="178" width="180" height="48" fill="none" stroke="#C93B2D" strokeWidth="1.5" strokeDasharray="5 4" />
          <text x="560" y="199" textAnchor="middle" fontSize="13" fontFamily="'Spline Sans Mono', monospace" fill="#C93B2D">Eval harness</text>
          <text x="560" y="216" textAnchor="middle" fontSize="11" fontFamily="'Spline Sans', sans-serif" fill="#555E7A">multi-model · multi-DB</text>

          {/* flows */}
          <line x1="160" y1="56" x2="222" y2="90" stroke="#181E33" strokeWidth="1.5" markerEnd="url(#arr)" />
          <line x1="160" y1="146" x2="222" y2="112" stroke="#181E33" strokeWidth="1.5" markerEnd="url(#arr)" />
          <line x1="400" y1="102" x2="462" y2="102" stroke="#181E33" strokeWidth="1.5" markerEnd="url(#arr)" />
          <line x1="650" y1="102" x2="712" y2="102" stroke="#181E33" strokeWidth="1.5" markerEnd="url(#arr)" />
          {/* eval feedback loop */}
          <line x1="560" y1="178" x2="560" y2="140" stroke="#C93B2D" strokeWidth="1.5" markerEnd="url(#arr)" />
          <text x="575" y="162" fontSize="10.5" fontFamily="'Spline Sans Mono', monospace" fill="#C93B2D">measures</text>
        </svg>
      </div>
      <p className="mt-3 max-w-[68ch] text-sm font-light text-ink-soft">
        Raw communication never reaches a model unmasked: de-identification sits
        between sources and extraction, and the evaluation harness (red, dashed)
        continuously measures pipeline output rather than trusting it.
      </p>
    </figure>
  );
}
