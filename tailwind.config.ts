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
        ink: "var(--ink)",
        surface: "rgb(var(--surface-rgb) / <alpha-value>)",
        "surface-deep": "rgb(var(--surface-deep-rgb) / <alpha-value>)",
        panel: "rgb(var(--panel-rgb) / <alpha-value>)",
        fg: "rgb(var(--fg-rgb) / <alpha-value>)",
        mint: "rgb(var(--mint-rgb) / <alpha-value>)",
        cyan: "rgb(var(--cyan-rgb) / <alpha-value>)",
        muted: "rgb(var(--muted-rgb) / <alpha-value>)",
        error: "rgb(var(--error-rgb) / <alpha-value>)",
        line: "rgb(var(--fg-rgb) / 0.08)",
      },
      fontFamily: {
        display: ['"Sora Variable"', "Sora", "system-ui", "sans-serif"],
        sans: ['"Manrope Variable"', "Manrope", "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono Variable"', "monospace"],
      },
      maxWidth: {
        shell: "1240px",
      },
      boxShadow: {
        glow: "0 0 60px -12px rgba(44, 229, 120, 0.35)",
        "glow-cyan": "0 0 60px -12px rgba(51, 185, 248, 0.3)",
        card: "0 24px 60px -28px rgba(0,0,0,0.9)",
      },
      transitionTimingFunction: {
        smooth: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translate3d(0,0,0)" },
          "100%": { transform: "translate3d(-50%,0,0)" },
        },
        "marquee-reverse": {
          "0%": { transform: "translate3d(-50%,0,0)" },
          "100%": { transform: "translate3d(0,0,0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "0.45", transform: "scale(1)" },
          "50%": { opacity: "0.8", transform: "scale(1.05)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "200% 0" },
          "100%": { backgroundPosition: "-200% 0" },
        },
        "spin-slow": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
      },
      animation: {
        marquee: "marquee 44s linear infinite",
        "marquee-reverse": "marquee-reverse 52s linear infinite",
        float: "float 7s ease-in-out infinite",
        "pulse-soft": "pulse-soft 6s ease-in-out infinite",
        shimmer: "shimmer 6s linear infinite",
        "spin-slow": "spin-slow 28s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
