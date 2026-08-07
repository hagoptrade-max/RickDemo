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
        ink: {
          950: "#050506",
          900: "#0a0a0b",
          800: "#101012",
          700: "#17171a",
          600: "#1f1f23",
          500: "#2a2a2f",
          400: "#3a3a41",
          300: "#5c5c66",
          200: "#8a8a93",
          100: "#c6c6cc",
        },
        accent: {
          DEFAULT: "#3b82f6",
          bright: "#38bdf8",
          electric: "#00d4ff",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        tightest: "-0.05em",
        tighter: "-0.035em",
      },
      fontSize: {
        "hero": ["clamp(3.5rem, 9vw, 9rem)", { lineHeight: "0.9", letterSpacing: "-0.045em" }],
        "display": ["clamp(2.5rem, 5.5vw, 5.5rem)", { lineHeight: "0.95", letterSpacing: "-0.04em" }],
        "section": ["clamp(2rem, 4vw, 3.75rem)", { lineHeight: "1", letterSpacing: "-0.035em" }],
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
      backgroundImage: {
        "grid-fade":
          "linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.6) 40%, #050506 100%)",
        "radial-fade":
          "radial-gradient(ellipse at center, rgba(59,130,246,0.15) 0%, transparent 60%)",
        "shine":
          "linear-gradient(110deg, transparent 30%, rgba(255,255,255,0.08) 50%, transparent 70%)",
      },
      boxShadow: {
        glass: "0 8px 40px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.06)",
        card: "0 20px 60px -20px rgba(0,0,0,0.7)",
        cardHover: "0 40px 80px -20px rgba(0,0,0,0.9), 0 0 40px rgba(59,130,246,0.15)",
        glow: "0 0 60px rgba(59,130,246,0.35)",
      },
      keyframes: {
        spinSlow: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        floatY: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        spinSlow: "spinSlow 22s linear infinite",
        spinSlower: "spinSlow 60s linear infinite",
        floatY: "floatY 6s ease-in-out infinite",
        shimmer: "shimmer 8s linear infinite",
        fadeUp: "fadeUp 0.9s cubic-bezier(0.16, 1, 0.3, 1) forwards",
      },
    },
  },
  plugins: [],
};
export default config;
