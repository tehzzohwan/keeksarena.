import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Poppins'", "sans-serif"],
        sans: ["'Poppins'", "sans-serif"],
        mono: ["'Space Mono'", "monospace"],
      },
      colors: {
        "forest-green": "#0C513F",
        "orange-brand": "#FF6B2C",
        "soft-cream": "#FFFBF2",
        "warm-yellow": "#FFEDB3",
      },
      borderRadius: { "3xl": "24px", "4xl": "32px" },
      boxShadow: {
        card: "0 4px 24px rgba(0,0,0,0.08)",
        "card-hover": "0 16px 48px rgba(12,81,63,0.13)",
        orange: "0 4px 16px rgba(255,107,44,0.35)",
        green: "0 4px 16px rgba(12,81,63,0.25)",
      },
    },
  },
  plugins: [],
};
export default config;
