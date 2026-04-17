import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        /** Deepest background */
        canvas: "#090a0c",
        /** Cards / panels */
        surface: "#12141a",
        /** Slightly elevated surfaces */
        raised: "#1a1d26",
        /** Primary text on dark */
        parchment: "#e8e4dc",
        /** Secondary text */
        subtle: "#949088",
        brand: {
          50: "#f5efe4",
          100: "#eadcc2",
          200: "#dfc89f",
          300: "#d5b47d",
          400: "#caa05a",
          500: "#b8842d",
          600: "#936923",
          700: "#6e4f1a",
          800: "#493411",
          900: "#241a09",
        },
        ember: "#c45c26",
        moss: "#5c6b52",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        panel: "0 24px 80px rgba(0, 0, 0, 0.45)",
        glow: "0 0 80px rgba(184, 132, 45, 0.12)",
      },
      backgroundImage: {
        "hero-mesh":
          "radial-gradient(ellipse 80% 60% at 50% -20%, rgba(184, 132, 45, 0.15), transparent), radial-gradient(ellipse 60% 40% at 100% 50%, rgba(196, 92, 38, 0.06), transparent)",
        "grain":
          "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E\")",
      },
    },
  },
  plugins: [],
} satisfies Config;
