import type { Config } from "tailwindcss";

/**
 * Design tokens — "Field Notebook" system (see DESIGN.md).
 * Notebook = the page. Terminal = the instruments taped into it.
 * Token NAMES are stable; only values changed in the reskin, so
 * every component and case page restyles automatically.
 */
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // notebook (light base)
        paper: "#FDFCF7",
        "paper-deep": "#F3F0E3",
        ink: "#2B2A26",
        "ink-soft": "#726F63",
        line: "#E8E4D4",
        marker: "#F5E6A8",       // tape
        "marker-soft": "#FBF3D3",
        cobalt: "#2456C4",       // pen blue
        redline: "#C4442A",      // red pencil
        mint: "#2E7D4F",
        // terminal (dark instruments)
        night: "#0B0E14",
        "night-panel": "#10141D",
        "night-line": "#1E2532",
        "night-soft": "#6B7690",
        "term-green": "#4ADE80",
        "term-amber": "#FBBF24",
        "term-red": "#F87171",
        "term-blue": "#60A5FA",
        "term-violet": "#A78BFA",
        periwinkle: "#7A8CFF",
        salmon: "#FF8B6B",
      },
      fontFamily: {
        display: ["Lora", "Georgia", "serif"],
        body: ["Lora", "Georgia", "serif"],
        hand: ["Caveat", "cursive"],
        mono: ["'IBM Plex Mono'", "'SF Mono'", "monospace"],
      },
      boxShadow: {
        card: "2px 3px 0 rgba(43,42,38,0.06)",
      },
    },
  },
  plugins: [],
};
export default config;
