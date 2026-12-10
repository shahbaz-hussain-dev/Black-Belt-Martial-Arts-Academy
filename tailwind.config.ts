import type { Config } from "tailwindcss";
import {
  borderRadius,
  colors,
  easing,
  fonts,
  shadows,
  spacing,
  timing,
} from "./src/config/theme.config";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          black: colors.black,
          gold: colors.gold,
          red: colors.red,
        },
        neutral: {
          darkGray: colors.darkGray,
          mediumGray: colors.mediumGray,
          lightGray: colors.lightGray,
        },
        accent: {
          green: colors.green,
          greenDark: colors.greenDark,
          greenDarkHover: colors.greenDarkHover,
          orange: colors.orange,
          blue: colors.blue,
        },
        surface: {
          dark: colors.bgDark,
          light: colors.bgLight,
        },
        "warm-cream": colors.warmCream,
        "burnt-orange": colors.burntOrange,
        "deep-navy": colors.deepNavy,
        "sage-green": colors.sageGreen,
      },
      fontFamily: {
        heading: fonts.heading.split(", "),
        body: fonts.body.split(", "),
        urdu: fonts.urdu.split(", "),
      },
      spacing,
      boxShadow: shadows,
      borderRadius,
      transitionDuration: {
        fast: timing.fast,
        normal: timing.normal,
        slow: timing.slow,
        slower: timing.slower,
      },
      transitionTimingFunction: easing,
    },
  },
  plugins: [],
};
export default config;
