"use client";

import { useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";

/**
 * A synthetic miniature of the org maps OrgApp reconstructs from
 * communication traces. Force-directed layout, draggable nodes.
 * Under prefers-reduced-motion the simulation settles once and renders static.
 */

type Node = {
  x: number; y: number; vx: number; vy: number;
  r: number; color: string; cluster: number; connector?: boolean;
};
type Edge = { a: number; b: number; w: number };

const CLUSTERS = [
  { color: "#FFE14D", n: 9 },  // engineering
  { color: "#7A8CFF", n: 8 },  // research
  { color: "#FF8B6B", n: 7 },  // operations
];
const CONNECTOR = "#5FD4A8";

export default function OrgGraph() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [counts, setCounts] = useState({ nodes: 0, edges: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const DPR = Math.min(window.devicePixelRatio || 1, 2);
    let W = 0, H = 0;
    let nodes: Node[] = [];
    let edges: Edge[] = [];
    let dragging: Node | null = null;
    let pointer = { x: 0, y: 0 };
    let raf = 0;

    const rand = (a: number, b: number) => a + Math.random() * (b - a);

    function resize() {
      const rect = canvas!.getBoundingClientRect();
      W = rect.width;
      H = rect.height;
      canvas!.width = W * DPR;
      canvas!.height = H * DPR;
      ctx!.setTransform(DPR, 0, 0, DPR, 0, 0);
    }

    function build() {
      nodes = [];
      edges = [];
      const centers = [
        { x: 0.24, y: 0.38 },
        { x: 0.72, y: 0.3 },
        { x: 0.5, y: 0.74 },
      ];
      CLUSTERS.forEach((c, ci) => {
        for (let i = 0; i < c.n; i++) {
          nodes.push({
            x: centers[ci].x * W + rand(-70, 70),
            y: centers[ci].y * H + rand(-60, 60),
            vx: 0, vy: 0,
            r: rand(3.5, 6.5),
            color: c.color,
            cluster: ci,
          });
        }
      });
      nodes.push({
        x: W * 0.5, y: H * 0.45, vx: 0, vy: 0,
        r: 8, color: CONNECTOR, cluster: 3, connector: true,
      });

      for (let ci = 0; ci < 3; ci++) {
        const idx = nodes
          .map((n, i) => (n.cluster === ci ? i : -1))
          .filter((i) => i >= 0);
        idx.forEach((a, k) => {
          for (let m = k + 1; m < idx.length; m++) {
            if (Math.random() < 0.42) edges.push({ a, b: idx[m], w: rand(0.4, 1.4) });
          }
        });
      }
      for (let t = 0; t < 6; t++) {
        const a = Math.floor(rand(0, nodes.length - 1));
        const b = Math.floor(rand(0, nodes.length - 1));
        if (a !== b && nodes[a].cluster !== nodes[b].cluster && !nodes[a].connector && !nodes[b].connector) {
          edges.push({ a, b, w: 0.35 });
        }
      }
      const conn = nodes.length - 1;
      nodes.forEach((n, i) => {
        if (i !== conn && Math.random() < 0.45)
          edges.push({ a: conn, b: i, w: rand(0.5, 1.1) });
      });
      setCounts({ nodes: nodes.length, edges: edges.length });
    }

    function step() {
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[j].x - nodes[i].x;
          const dy = nodes[j].y - nodes[i].y;
          const d2 = dx * dx + dy * dy || 1;
          if (d2 < 22000) {
            const d = Math.sqrt(d2);
            const f = 420 / d2;
            const fx = (dx / d) * f, fy = (dy / d) * f;
            nodes[i].vx -= fx; nodes[i].vy -= fy;
            nodes[j].vx += fx; nodes[j].vy += fy;
          }
        }
      }
      edges.forEach((e) => {
        const A = nodes[e.a], B = nodes[e.b];
        const dx = B.x - A.x, dy = B.y - A.y;
        const d = Math.sqrt(dx * dx + dy * dy) || 1;
        const f = (d - 92) * 0.004 * e.w;
        const fx = (dx / d) * f, fy = (dy / d) * f;
        A.vx += fx; A.vy += fy; B.vx -= fx; B.vy -= fy;
      });
      nodes.forEach((n) => {
        n.vx += (W / 2 - n.x) * 0.0006;
        n.vy += (H / 2 - n.y) * 0.0006;
        n.vx *= 0.86; n.vy *= 0.86;
        if (n !== dragging) { n.x += n.vx; n.y += n.vy; }
        n.x = Math.max(14, Math.min(W - 14, n.x));
        n.y = Math.max(14, Math.min(H - 14, n.y));
      });
      if (dragging) { dragging.x = pointer.x; dragging.y = pointer.y; }
    }

    function draw() {
      ctx!.clearRect(0, 0, W, H);
      edges.forEach((e) => {
        const A = nodes[e.a], B = nodes[e.b];
        ctx!.strokeStyle = `rgba(140,150,185,${0.1 + e.w * 0.1})`;
        ctx!.lineWidth = 0.6 + e.w * 0.9;
        ctx!.beginPath(); ctx!.moveTo(A.x, A.y); ctx!.lineTo(B.x, B.y); ctx!.stroke();
      });
      nodes.forEach((n) => {
        ctx!.beginPath();
        ctx!.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx!.fillStyle = n.color;
        ctx!.fill();
        if (n.connector) {
          ctx!.beginPath();
          ctx!.arc(n.x, n.y, n.r + 5, 0, Math.PI * 2);
          ctx!.strokeStyle = "rgba(95,212,168,0.45)";
          ctx!.lineWidth = 1.2;
          ctx!.stroke();
        }
      });
    }

    function loop() { step(); draw(); raf = requestAnimationFrame(loop); }

    const localXY = (ev: MouseEvent | TouchEvent) => {
      const r = canvas!.getBoundingClientRect();
      const t = "touches" in ev ? ev.touches[0] : ev;
      return { x: t.clientX - r.left, y: t.clientY - r.top };
    };
    const nodeAt = (x: number, y: number) => {
      for (let i = nodes.length - 1; i >= 0; i--) {
        const dx = nodes[i].x - x, dy = nodes[i].y - y;
        if (dx * dx + dy * dy < (nodes[i].r + 10) ** 2) return nodes[i];
      }
      return null;
    };
    const down = (ev: MouseEvent | TouchEvent) => {
      const p = localXY(ev);
      const n = nodeAt(p.x, p.y);
      if (n) {
        dragging = n; pointer = p;
        canvas!.style.cursor = "grabbing";
        ev.preventDefault();
      }
    };
    const move = (ev: MouseEvent | TouchEvent) => {
      if (!dragging) return;
      pointer = localXY(ev);
      if (reduced) { dragging.x = pointer.x; dragging.y = pointer.y; draw(); }
      ev.preventDefault();
    };
    const up = () => { dragging = null; canvas!.style.cursor = "grab"; };

    canvas.addEventListener("mousedown", down);
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseup", up);
    canvas.addEventListener("touchstart", down, { passive: false });
    canvas.addEventListener("touchmove", move, { passive: false });
    canvas.addEventListener("touchend", up);
    const onResize = () => {
      resize(); build();
      if (reduced) { for (let k = 0; k < 220; k++) step(); draw(); }
    };
    window.addEventListener("resize", onResize);

    resize();
    build();
    if (reduced) {
      for (let k = 0; k < 220; k++) step();
      draw();
    } else {
      loop();
    }

    return () => {
      cancelAnimationFrame(raf);
      canvas.removeEventListener("mousedown", down);
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseup", up);
      canvas.removeEventListener("touchstart", down);
      canvas.removeEventListener("touchmove", move);
      canvas.removeEventListener("touchend", up);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <section id="instrument" className="bg-ink text-paper">
      <div className="mx-auto max-w-[1060px] px-5 py-16 md:px-12 md:py-24">
        <Reveal>
          <div className="mb-3.5 flex flex-wrap items-baseline gap-4">
            <span className="font-mono text-[12.5px] uppercase tracking-[0.14em] text-marker">
              02 — The instrument
            </span>
            <h2 className="font-display text-[clamp(28px,4vw,44px)] leading-[1.1] tracking-[-0.01em]">
              What a behavioral trace looks like
            </h2>
          </div>
          <p className="mb-10 max-w-[62ch] font-light text-night-soft">
            A live, synthetic miniature of the kind of map OrgApp reconstructs from
            communication data. No org chart was consulted —{" "}
            <strong className="font-medium text-paper">
              structure emerges from who actually talks to whom.
            </strong>{" "}
            Drag a node. Watch the organization resist you.
          </p>

          <div className="relative border border-night-line bg-night">
            <canvas
              ref={canvasRef}
              aria-label="Interactive network graph of a synthetic organization, where clusters emerge from simulated communication patterns"
              className="block h-[480px] w-full cursor-grab"
            />
            <div className="pointer-events-none absolute left-3.5 top-3.5 flex flex-col gap-1.5">
              <span className="font-mono text-[11.5px] tracking-[0.06em] text-night-soft">
                SOURCE — <b className="font-medium text-marker">synthetic communication traces</b>
              </span>
              <span className="font-mono text-[11.5px] tracking-[0.06em] text-night-soft">
                NODES — <b className="font-medium text-marker">{counts.nodes}</b> · EDGES —{" "}
                <b className="font-medium text-marker">{counts.edges}</b>
              </span>
              <span className="font-mono text-[11.5px] tracking-[0.06em] text-night-soft">
                DRAG A NODE TO PERTURB
              </span>
            </div>
          </div>

          <div className="flex flex-wrap justify-between gap-4 pt-3.5 font-mono text-xs tracking-[0.04em] text-night-soft">
            <div className="flex flex-wrap gap-4">
              <LegendDot color="#FFE14D" label="engineering" />
              <LegendDot color="#7A8CFF" label="research" />
              <LegendDot color="#FF8B6B" label="operations" />
              <LegendDot color="#5FD4A8" label="the person who secretly connects everyone" />
            </div>
            <span>edge weight ∝ message volume</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function LegendDot({ color, label }: { color: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-2">
      <i className="inline-block h-[9px] w-[9px] rounded-full" style={{ background: color }} />
      {label}
    </span>
  );
}
