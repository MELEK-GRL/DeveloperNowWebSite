import type { Config } from "tailwindcss";
import { colors } from "./src/theme/colors";

/** Tailwind v4 reads this through `@config` in globals.css. */
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors,
    },
  },
};

export default config;
