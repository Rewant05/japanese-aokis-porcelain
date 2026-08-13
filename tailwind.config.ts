import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        porcelain: "#fbfaf6",
        rice: "#f3efe6",
        indigoInk: "#092f5f",
        cobalt: "#164f96",
        kilnRed: "#a83422",
        cinnabar: "#d5482f",
        oldGold: "#b99248",
        charcoal: "#201a18",
        sumi: "#3f3833"
      },
      fontFamily: {
        display: ["Cormorant Garamond", "Georgia", "serif"],
        serif: ["Georgia", "Times New Roman", "serif"],
        sans: ["Inter", "Avenir Next", "Segoe UI", "sans-serif"]
      },
      boxShadow: {
        porcelain: "0 22px 60px rgba(9, 47, 95, 0.14)",
        editorial: "0 24px 80px rgba(32, 26, 24, 0.12)"
      },
      backgroundImage: {
        "porcelain-grain":
          "radial-gradient(circle at 20% 10%, rgba(22,79,150,.08), transparent 18%), radial-gradient(circle at 80% 30%, rgba(185,146,72,.12), transparent 16%), linear-gradient(135deg, rgba(255,255,255,.84), rgba(243,239,230,.9))",
        "cobalt-grid":
          "linear-gradient(90deg, rgba(22,79,150,.12) 1px, transparent 1px), linear-gradient(rgba(22,79,150,.12) 1px, transparent 1px)"
      },
      keyframes: {
        floatPattern: {
          "0%, 100%": { transform: "translate3d(0,0,0) rotate(0deg)" },
          "50%": { transform: "translate3d(14px,-18px,0) rotate(4deg)" }
        },
        slowSpin: {
          to: { transform: "rotate(360deg)" }
        },
        shimmer: {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "120% 50%" }
        },
        revealUp: {
          from: { opacity: "0", transform: "translateY(28px)" },
          to: { opacity: "1", transform: "translateY(0)" }
        }
      },
      animation: {
        "float-pattern": "floatPattern 12s ease-in-out infinite",
        "slow-spin": "slowSpin 42s linear infinite",
        shimmer: "shimmer 7s linear infinite",
        "reveal-up": "revealUp .8s ease forwards"
      }
    }
  },
  plugins: []
};

export default config;
