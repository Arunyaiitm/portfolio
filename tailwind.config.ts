import type { Config } from "tailwindcss";

/**
 * Design tokens live here — the single source of truth for the visual system.
 * See DESIGN.md for the rationale behind every value.
 */
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#F9F8F3",
        "paper-deep": "#EFEDE2",
        ink: "#181E33",
        "ink-soft": "#555E7A",
        line: "#DEDCCF",
        marker: "#FFE14D",
        "marker-soft": "#FFF3B8",
        cobalt: "#2447CE",
        redline: "#C93B2D",
        "night": "#131829",
        "night-line": "#333B57",
        "night-soft": "#8B93AE",
        mint: "#5FD4A8",
        periwinkle: "#7A8CFF",
        salmon: "#FF8B6B",
      },
      fontFamily: {
        display: ["Newsreader", "Georgia", "serif"],
        body: ["'Spline Sans'", "-apple-system", "sans-serif"],
        mono: ["'Spline Sans Mono'", "'SF Mono'", "monospace"],
      },
      boxShadow: {
        card: "0 1px 0 #DEDCCF, 6px 6px 0 #EFEDE2",
      },
    },
  },
  plugins: [],
};
export default config;
