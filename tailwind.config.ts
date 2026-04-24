import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#f7f2e8",
        parchment: "#ede5d0",
        "deep-parchment": "#ddd5bc",
        blush: "#f5c8c8",
        lavender: "#ddd0f0",
        mint: "#c0ddd5",
        peach: "#f5d8b8",
        rose: "#e89898",
        "dusty-rose": "#c8687a",
        mauve: "#c0a0d0",
        sage: "#88b0a0",
        ink: "#1e1408",
        "ink-mid": "#3a2a1a",
        "ink-light": "#5a4535",
        "ink-faded": "#9a8870",
        border: "#c8b898",
      },
      fontFamily: {
        elite: ["'Special Elite'", "cursive"],
        courier: ["'Courier Prime'", "monospace"],
        vt: ["'VT323'", "monospace"],
        playfair: ["'Playfair Display'", "serif"],
        fell: ["'IM Fell English'", "serif"],
      },
      animation: {
        "rise-in": "riseIn 0.7s ease both",
        blink: "blink 0.55s step-end infinite",
        pulse: "pulse 2.5s ease-in-out infinite",
        "carriage-slide": "carriageSlide 6s ease-in-out infinite alternate",
      },
      keyframes: {
        riseIn: {
          from: { opacity: "0", transform: "translateY(22px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
        carriageSlide: {
          "0%": { left: "2%" },
          "100%": { left: "76%" },
        },
      },
      boxShadow: {
        key: "0 4px 0 #857565, 0 5px 3px rgba(0,0,0,0.34), inset 0 1px 0 rgba(255,255,255,0.9)",
        "key-pressed":
          "0 1px 0 #857565, 0 2px 2px rgba(0,0,0,0.28), inset 0 2px 3px rgba(0,0,0,0.1)",
        machine:
          "0 14px 34px rgba(20,12,4,0.2), 0 28px 64px rgba(20,12,4,0.12)",
        paper: "0 -8px 24px rgba(0,0,0,0.3)",
      },
    },
  },
  plugins: [],
};

export default config;
