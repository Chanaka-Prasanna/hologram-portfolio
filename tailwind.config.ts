import type { Config } from "tailwindcss";
import plugin from "tailwindcss/plugin";

export default {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          900: "#040816",
          800: "#070b1f",
        },
        neon: {
          cyan: "#00e5ff",
          magenta: "#ff1f6a",
          violet: "#9b5cff",
          lime: "#b6ff3b",
        },
      },
      boxShadow: {
        glow: "0 0 10px rgba(0,229,255,0.35), 0 0 30px rgba(155,92,255,0.25)",
        innerglow: "inset 0 0 20px rgba(0,229,255,0.15)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        flicker: {
          "0%, 100%": { opacity: 1 },
          "10%": { opacity: 0.97 },
          "20%": { opacity: 0.92 },
          "30%": { opacity: 0.99 },
          "40%": { opacity: 0.94 },
          "50%": { opacity: 0.98 },
          "60%": { opacity: 0.96 },
          "70%": { opacity: 0.99 },
          "80%": { opacity: 0.93 },
          "90%": { opacity: 0.98 },
        },
        ripple: {
          from: { transform: "scale(0.9)", opacity: 0.4 },
          to: { transform: "scale(1.4)", opacity: 0 },
        },
        spectrum: {
          "0%": { filter: "hue-rotate(0deg)" },
          "100%": { filter: "hue-rotate(360deg)" },
        },
      },
      animation: {
        float: "float 5s ease-in-out infinite",
        flicker: "flicker 6s linear infinite",
        ripple: "ripple 600ms ease-out",
        spectrum: "spectrum 12s linear infinite",
      },
    },
  },
  plugins: [
    plugin(function ({ addUtilities }) {
      addUtilities({
        ".scanlines": {
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(255,255,255,0.06) 0, rgba(255,255,255,0.06) 1px, transparent 1px, transparent 3px)",
        },
        ".holo-border": {
          border: "1px solid rgba(255,255,255,0.15)",
          boxShadow:
            "0 0 0 1px rgba(255,255,255,0.06) inset, 0 0 20px rgba(0,229,255,0.2)",
        },
        ".glass": {
          background: "rgba(255,255,255,0.06)",
          backdropFilter: "blur(10px)",
        },
        ".neon-text": {
          textShadow: "0 0 8px rgba(0,229,255,0.7)",
        },
      });
    }),
  ],
} satisfies Config;
