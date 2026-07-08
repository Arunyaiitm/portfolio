"use client";

import { useRef, useState } from "react";
import SectionHead from "./SectionHead";

/**
 * "The journey — in motion." A personal video, not evidence:
 * this is the one section where the narrator gets to just be a person.
 *
 * WIRING THE REAL VIDEO (when ready):
 *   1. Put the file in /public (e.g. /public/journey.mp4) or host it
 *      (Vercel Blob / YouTube unlisted / Cloudflare Stream for big files).
 *   2. Set VIDEO_SRC below to "/journey.mp4" or the hosted URL.
 *   The local "preview" button below never uploads anything — it's a
 *   browser-only object URL for checking the layout with a real file.
 */
const VIDEO_SRC = ""; // e.g. "/journey.mp4"

export default function JourneyVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [localName, setLocalName] = useState<string | null>(null);
  const hasSource = Boolean(VIDEO_SRC) || Boolean(localName);

  function onPick(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (!f || !videoRef.current) return;
    videoRef.current.src = URL.createObjectURL(f);
    setLocalName(f.name);
    videoRef.current.play().catch(() => {});
  }

  return (
    <section id="journey" className="mx-auto max-w-[900px] px-5 py-14">
      <SectionHead fig="OFF THE RECORD — MOVING IMAGE" title="The journey, in motion" />
      <span className="mb-5 inline-block rotate-[-1deg] font-hand text-[22px] text-cobalt">
        the person behind the pipelines — say hi ↓
      </span>

      <div className="tape-card tape-r border-[6px] border-white bg-black shadow-[0_2px_10px_rgba(43,42,38,0.18)]">
        <div className="relative">
          <video
            ref={videoRef}
            controls
            playsInline
            preload="metadata"
            src={VIDEO_SRC || undefined}
            className="block aspect-video w-full bg-[#0B0B0B]"
          />
          {!hasSource && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[repeating-linear-gradient(45deg,#141414,#141414_12px,#191919_12px,#191919_24px)] text-[#CFCBC0]">
              <span className="font-mono text-[12.5px]">
                [ SEGMENT RESERVED — FOOTAGE COMING ]
              </span>
              <label
                htmlFor="vfile"
                className="cursor-pointer border-[1.5px] border-marker px-4 py-2 font-mono text-[12.5px] text-marker hover:bg-marker/10"
              >
                load a local file to preview
              </label>
              <input
                id="vfile"
                type="file"
                accept="video/*"
                hidden
                onChange={onPick}
              />
            </div>
          )}
        </div>
      </div>
      <span className="mt-2.5 inline-block rotate-[-1deg] font-hand text-[21px] text-cobalt">
        {localName
          ? `↑ ${localName} — local preview only (set VIDEO_SRC before shipping)`
          : "↑ my story, IIT Bhilai → DeepMind → Stanford — taped in when ready"}
      </span>
    </section>
  );
}
