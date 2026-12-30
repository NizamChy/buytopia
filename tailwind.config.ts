import type { Config } from "tailwindcss";

// Orange and brown come from the logo.
export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: "#260b0b", soft: "#6b5450" },
        orange: { DEFAULT: "#f28a1e", dark: "#a85200", tint: "#ffe7c9" },
        rule: "#e5d9d2",
      },
      fontFamily: {
        sans: ["var(--font-body)", "sans-serif"],
        display: ["var(--font-display)", "sans-serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;
