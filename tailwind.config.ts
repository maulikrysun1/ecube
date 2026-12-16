import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: "#F26B21", deep: "#D4520C", soft: "#FFE9DB" },
        ink: "#17241D",
        paper: "#F5F4ED",
        forest: "#18382E",
        moss: "#547763",
        lime: "#D7ED75",
      },
      fontFamily: { display: ["var(--font-display)", "system-ui", "sans-serif"], sans: ["var(--font-inter)", "system-ui", "sans-serif"] },
    },
  },
  plugins: [],
};
export default config;
