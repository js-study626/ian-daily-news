import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        newsGold: "#F4B700",
        newsGoldDark: "#D97706",
        newsGreen: "#63B74B",
      },
    },
  },
  plugins: [],
};
export default config;
