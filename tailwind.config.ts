import type { Config } from "tailwindcss";

// Colours are CSS variables (RGB channels) so they can switch with the theme
// while keeping Tailwind opacity modifiers like `bg-secondary/50`.
const themeColor = (name: string) => `rgb(var(--color-${name}) / <alpha-value>)`;

export default {
  content: [
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        text: themeColor("text"),
        background: themeColor("background"),
        primary: themeColor("primary"),
        secondary: themeColor("secondary"),
        accent: themeColor("accent"),
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
      },
      dropShadow: {
        ds: "0px 8px 8px rgba(125, 126, 130, 0.25)",
      },
      margin: {
        42: "10.5rem",
      },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(16px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out both",
      },
    },
  },
  plugins: [],
} satisfies Config;
