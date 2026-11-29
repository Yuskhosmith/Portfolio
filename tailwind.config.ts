import type { Config } from "tailwindcss";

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
        border: themeColor("border"),
        "border-strong": themeColor("border-strong"),
      },
      boxShadow: {
        card: "var(--shadow-card)",
        "card-hover": "var(--shadow-card-hover)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
      },
      margin: {
        42: "10.5rem",
      },
    },
  },
  plugins: [],
} satisfies Config;
