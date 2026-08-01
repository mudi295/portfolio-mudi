/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#093C5D",
        secondary: "#3B7597",
        accent: "#6FD1D7",
        base: "#E7EEF2",
        "base-alt": "#DDE8EC",
        card: "#F4F8FA",
        ink: "#102A43",
        "ink-soft": "#486581",
        line: "rgba(9,60,93,0.08)",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
        mono: ["'JetBrains Mono'", "ui-monospace", "monospace"],
      },
      boxShadow: {
        // Neumorphic dual shadow — the core surface treatment from the Stitch design system
        neu: "-6px -6px 14px rgba(255,255,255,0.85), 8px 8px 20px rgba(184,198,204,0.5)",
        "neu-lg":
          "-10px -10px 24px rgba(255,255,255,0.9), 14px 14px 34px rgba(184,198,204,0.55)",
        "neu-inset":
          "inset -4px -4px 10px rgba(255,255,255,0.8), inset 4px 4px 10px rgba(184,198,204,0.5)",
        glow: "0 0 32px rgba(111,209,215,0.35)",
      },
      backgroundImage: {
        "grad-primary":
          "linear-gradient(135deg,#093C5D 0%,#3B7597 60%,#6FD1D7 100%)",
        "grad-secondary": "linear-gradient(135deg,#3B7597,#6FD1D7)",
        "grad-button": "linear-gradient(135deg,#093C5D,#3B7597)",
        "grad-hover": "linear-gradient(135deg,#3B7597,#6FD1D7)",
        "grad-hero":
          "radial-gradient(circle at top right, rgba(111,209,215,.30), transparent 60%)",
        "grad-section":
          "linear-gradient(180deg, rgba(255,255,255,.20), transparent)",
      },
      borderRadius: {
        "2.5xl": "1.25rem",
      },
      keyframes: {
        float: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        "blob-drift": {
          "0%,100%": { transform: "translate(0,0) scale(1)" },
          "33%": { transform: "translate(40px,-30px) scale(1.08)" },
          "66%": { transform: "translate(-30px,25px) scale(0.95)" },
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        "mesh-drift": {
          "0%,100%": { backgroundPosition: "0% 0%, 100% 100%, 50% 50%" },
          "50%": { backgroundPosition: "100% 50%, 0% 50%, 30% 70%" },
        },
        "spin-slow": {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
        "spin-slow-reverse": {
          from: { transform: "rotate(360deg)" },
          to: { transform: "rotate(0deg)" },
        },
        shimmer: {
          "0%": { transform: "translateX(-120%) skewX(-12deg)" },
          "100%": { transform: "translateX(220%) skewX(-12deg)" },
        },
        "glow-pulse": {
          "0%,100%": { opacity: 0.5, transform: "scale(1)" },
          "50%": { opacity: 0.9, transform: "scale(1.06)" },
        },
        "ripple-out": {
          "0%": { transform: "scale(0)", opacity: 0.45 },
          "100%": { transform: "scale(3.2)", opacity: 0 },
        },
        "scroll-line": {
          "0%": { transform: "scaleY(0)", transformOrigin: "top" },
          "50%": { transform: "scaleY(1)", transformOrigin: "top" },
          "51%": { transformOrigin: "bottom" },
          "100%": { transform: "scaleY(0)", transformOrigin: "bottom" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-slow": "float 9s ease-in-out infinite",
        blob: "blob-drift 18s ease-in-out infinite",
        marquee: "marquee 30s linear infinite",
        "mesh-drift": "mesh-drift 24s ease-in-out infinite",
        "spin-slow": "spin-slow 40s linear infinite",
        "spin-slow-reverse": "spin-slow-reverse 55s linear infinite",
        shimmer: "shimmer 2.6s ease-in-out infinite",
        "glow-pulse": "glow-pulse 4s ease-in-out infinite",
        "ripple-out": "ripple-out 700ms ease-out forwards",
        "scroll-line": "scroll-line 2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
