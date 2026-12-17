import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#1B2B4B",
        navy: { DEFAULT: "#1C2B4A", deep: "#132036" },
        teal: { DEFAULT: "#157C7C", dk: "#0F6666", soft: "#5FB8B0" },
        mint: { DEFAULT: "#A9E8D4", soft: "#CBF1E5" },
        brand: "#2E9E5B",
        indigo: "#3B5BDB",
        bubble: "#8FE3C8",
        canvas: "#EDEFFB",
        tile: "#E3E6FA",
        danger: { DEFAULT: "#E06A6A", soft: "#FCECEC" },
        muted: "#66718C",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        card: "1.4rem",
      },
      boxShadow: {
        card: "0 1px 2px rgba(27,43,75,0.05), 0 10px 30px -18px rgba(27,43,75,0.25)",
        soft: "0 10px 30px -14px rgba(27,43,75,0.28)",
        pill: "0 4px 14px -6px rgba(27,43,75,0.35)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        blink: {
          "0%, 80%, 100%": { opacity: "0.25", transform: "translateY(0)" },
          "40%": { opacity: "1", transform: "translateY(-3px)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.45s cubic-bezier(0.22,1,0.36,1) both",
        "fade-in": "fade-in 0.4s ease both",
        blink: "blink 1.4s infinite both",
      },
    },
  },
  plugins: [],
};

export default config;
