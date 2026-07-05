"use client";

import { motion, useScroll, useSpring } from "framer-motion";

const links = [
  ["Evidence", "#evidence"],
  ["Instrument", "#instrument"],
  ["Record", "#record"],
  ["Off the record", "#offrecord"],
  ["Contact", "#contact"],
];

export default function Nav() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 26 });

  return (
    <nav
      aria-label="Primary"
      className="sticky top-0 z-50 border-b border-line bg-paper/85 backdrop-blur-md"
    >
      {/* scroll progress rendered as the redline "tape" */}
      <motion.div
        aria-hidden
        className="absolute bottom-0 left-0 h-[2px] w-full origin-left bg-redline"
        style={{ scaleX: progress }}
      />
      <div className="flex items-center justify-between px-5 py-3.5 md:px-12">
        <a
          href="#top"
          className="font-mono text-[13px] uppercase tracking-[0.08em] text-ink no-underline"
        >
          ANANYA <b className="font-medium text-cobalt">/ EVIDENCE ON FILE</b>
        </a>
        <ul className="hidden gap-6 md:flex">
          {links.map(([label, href]) => (
            <li key={href}>
              <a
                href={href}
                className="font-mono text-[12.5px] uppercase tracking-[0.06em] text-ink-soft no-underline hover:text-ink"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
