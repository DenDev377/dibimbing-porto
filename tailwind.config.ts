import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: "#FFFDF9",
          card: "#FFFFFF",
          border: "#EDE6DC",
          accent: "#EA580C",
          "accent-hover": "#C2410C",
          whatsapp: "#16A34A",
          "whatsapp-hover": "#15803D",
          text: "#1C1917",
          muted: "#57534E",
          placeholder: "#F5EFE6",
        },
      },
      fontFamily: {
        sans: ["'Plus Jakarta Sans'", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;

