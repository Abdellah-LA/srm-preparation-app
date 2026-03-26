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
        srm: {
          deep: "#003366",
          cyan: "#00f2ff",
        },
      },
      boxShadow: {
        glass: "0 8px 32px rgba(0, 51, 102, 0.35)",
      },
    },
  },
  plugins: [],
};

export default config;
