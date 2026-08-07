import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        base: "#12141C",
        panel: "#1E2230",
        panel2: "#252A3B",
        cyan: {
          DEFAULT: "#5EEAD4",
          dim: "#2DD4BF",
        },
        amber: {
          DEFAULT: "#FFB454",
          dim: "#E09A3E",
        },
        coral: "#FF6B6B",
        ink: "#F1F3F4",
        muted: "#8B93A7",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      backgroundImage: {
        scan: "repeating-linear-gradient(0deg, rgba(94,234,212,0.035) 0px, rgba(94,234,212,0.035) 1px, transparent 1px, transparent 3px)",
        grid: "linear-gradient(rgba(94,234,212,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(94,234,212,0.06) 1px, transparent 1px)",
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(94,234,212,0.4), 0 0 24px rgba(94,234,212,0.25)",
        glowAmber: "0 0 0 1px rgba(255,180,84,0.4), 0 0 24px rgba(255,180,84,0.25)",
      },
      keyframes: {
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
      },
      animation: {
        blink: "blink 1s step-end infinite",
      },
    },
  },
  plugins: [],
};

export default config;
