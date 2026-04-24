import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Plus Jakarta Sans'", "sans-serif"],
        sans: ["'Inter'", "sans-serif"],
      },
      colors: {
        green: {
          forest: "#0C513F",
          light: "#0e6b53",
          50: "#f0faf6",
          100: "#d1f5e3",
        },
        orange: {
          brand: "#FF6B2C",
          light: "#fff0ea",
        },
        cream: {
          DEFAULT: "#FFFBF2",
          yellow: "#FFEDB3",
        },
      },
      borderRadius: {
        "2xl": "16px",
        "3xl": "24px",
        "4xl": "32px",
      },
      boxShadow: {
        card: "0 4px 24px rgba(0,0,0,0.08)",
        "card-hover": "0 16px 48px rgba(12,81,63,0.13)",
        orange: "0 4px 16px rgba(255,107,44,0.35)",
        green: "0 4px 16px rgba(12,81,63,0.25)",
      },
      animation: {
        "fade-up": "fadeUp 0.5s ease-out forwards",
        "fade-in": "fadeIn 0.4s ease-out forwards",
        float: "float 4s ease-in-out infinite",
        float2: "float2 6s ease-in-out infinite",
        "slide-up": "slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "spin-slow": "spin-slow 20s linear infinite",
        "pop-in": "popIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) forwards",
        shimmer: "shimmer 1.5s infinite",
      },
    },
  },
  plugins: [],
};
export default config;
