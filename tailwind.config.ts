import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#FBF7F0", // warm off-white
        ink: "#1F2328",
        "ink-soft": "#5B6170",
        line: "#E8E1D5",
        accent: "#0F766E", // the one strong accent (teal)
        "accent-dark": "#115E59",
        "accent-soft": "#E3F2EF",
      },
    },
  },
  plugins: [],
};
export default config;
