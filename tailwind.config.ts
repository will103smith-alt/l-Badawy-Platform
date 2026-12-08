import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: { extend: { colors: { navy: "#102B49", bluebrand: "#2463A0", mint: "#16A078" } } },
  plugins: []
};
export default config;
