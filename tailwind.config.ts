import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#111111",
        paper: "#f6f2ea",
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
      },
      fontFamily: {
        display: ["Georgia", "serif"],
        body: ["Segoe UI", "sans-serif"],
      },
      boxShadow: {
        panel: "0 20px 60px rgba(17, 17, 17, 0.12)",
      },
    },
  },
  plugins: [],
} satisfies Config;
