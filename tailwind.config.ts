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
        /* Base tones — warm and textured */
        bone: {
          50: "#faf6ed",
          100: "#f4ecd8",
          200: "#e8dbba",
          300: "#d9c58f",
          400: "#c4a961",
          500: "#a48745",
        },
        coal: {
          950: "#0e0c09",
          900: "#151210",
          800: "#1e1a15",
          700: "#2a231c",
          600: "#3a2f24",
          500: "#4e4030",
          400: "#6c5945",
          300: "#8a7259",
        },
        /* Accents */
        barn: {
          DEFAULT: "#a12828",
          light: "#c13232",
          dark: "#7a1c1c",
        },
        amber: {
          DEFAULT: "#c98a15",
          light: "#e5a423",
          dark: "#95650f",
        },
        navy: {
          DEFAULT: "#1a2a44",
          light: "#25385a",
        },
        flag: {
          red: "#b22234",
          blue: "#3c3b6e",
        },
      },
      fontFamily: {
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
      },
      letterSpacing: {
        tightest: "-0.045em",
        tighter: "-0.02em",
        widest: "0.25em",
      },
      fontSize: {
        hero: ["clamp(3.5rem, 10vw, 8.5rem)", { lineHeight: "0.88", letterSpacing: "0" }],
        display: ["clamp(2.5rem, 6vw, 5.5rem)", { lineHeight: "0.95", letterSpacing: "0" }],
        section: ["clamp(2rem, 4.5vw, 4rem)", { lineHeight: "0.98", letterSpacing: "0" }],
      },
      borderRadius: {
        DEFAULT: "0.25rem",
        md: "0.375rem",
        lg: "0.5rem",
      },
      boxShadow: {
        stamp: "0 6px 0 0 rgba(0,0,0,0.15), 0 2px 8px rgba(0,0,0,0.35)",
        card: "0 2px 0 0 rgba(0,0,0,0.10), 0 12px 30px -12px rgba(15,10,5,0.35)",
        hardBtn: "0 4px 0 0 rgba(0,0,0,0.25)",
        hardBtnPressed: "0 2px 0 0 rgba(0,0,0,0.25)",
      },
      backgroundImage: {
        "paper":
          "radial-gradient(1200px 500px at 50% -10%, rgba(201,138,21,0.10), transparent 60%)",
        "kraft":
          "linear-gradient(180deg, #f4ecd8 0%, #efe4c5 100%)",
        "stripe":
          "repeating-linear-gradient(45deg, rgba(0,0,0,0.06) 0 2px, transparent 2px 12px)",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        wave: {
          "0%,100%": { transform: "translateY(0) rotate(-1deg)" },
          "50%": { transform: "translateY(-2px) rotate(1deg)" },
        },
      },
      animation: {
        fadeUp: "fadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        marquee: "marquee 45s linear infinite",
        wave: "wave 3s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
