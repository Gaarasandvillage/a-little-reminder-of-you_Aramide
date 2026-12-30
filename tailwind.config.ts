import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: "#F7F1E5",
        butter: "#F4D978",
        champagne: "#D8C9A5",
        olive: "#7D8267",
        charcoal: "#292820",
        warmwhite: "#FFFEFA",
      },
      fontFamily: {
        // Local/system stacks avoid build-time Google Fonts downloads.
        serif: ["Georgia", "'Times New Roman'", "serif"],
        sans: ["var(--font-geist)", "Arial", "sans-serif"],
        handwritten: ["'Segoe Print'", "'Bradley Hand'", "'Comic Sans MS'", "cursive"],
      },
      animation: {
        "petal-fall": "petalFall 8s ease-in-out infinite",
        bloom: "bloom 1.2s ease-out forwards",
      },
      keyframes: {
        petalFall: {
          "0%": { transform: "translateY(-10%) rotate(0deg)", opacity: "0.8" },
          "100%": { transform: "translateY(110vh) rotate(360deg)", opacity: "0" },
        },
        bloom: {
          "0%": { transform: "scale(0.3)", opacity: "0" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
