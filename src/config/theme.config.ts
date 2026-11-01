// Single source for design tokens. Values come from DESIGN_SYSTEM.md.
// tailwind.config.ts and globals.css both read from here.

export const colors = {
  black: "#000000",
  gold: "#D4AF37",
  red: "#C41E3A",
  white: "#FFFFFF",
  darkGray: "#1A1A1A",
  mediumGray: "#4A4A4A",
  lightGray: "#F5F5F5",
  green: "#4CAF50",
  // Darker green for CTA buttons: white text on #4CAF50 is only ~2.8:1.
  // #2E7D32 gives ~5.1:1 and passes WCAG AA for normal text.
  greenDark: "#2E7D32",
  greenDarkHover: "#1B5E20",
  orange: "#FF9800",
  blue: "#2196F3",
  bgDark: "#0F0F0F",
  bgLight: "#FAFAFA",
  // South Asian warmth colors for redesign
  warmCream: "#F5E6D3",
  burntOrange: "#D97706",
  deepNavy: "#1A3A52",
  sageGreen: "#6B8E6F",
} as const;

export const fonts = {
  heading: "'Inter', 'Segoe UI', sans-serif",
  body: "'Inter', 'Segoe UI', sans-serif",
  urdu: "'Jameel Noori Nastaliq', serif",
} as const;

export const spacing = {
  xs: "4px",
  sm: "8px",
  md: "16px",
  lg: "24px",
  xl: "32px",
  xxl: "48px",
  xxxl: "64px",
} as const;

export const shadows = {
  sm: "0 1px 2px rgba(0, 0, 0, 0.1)",
  md: "0 4px 6px rgba(0, 0, 0, 0.15)",
  lg: "0 10px 15px rgba(0, 0, 0, 0.2)",
  xl: "0 20px 25px rgba(0, 0, 0, 0.25)",
} as const;

export const borderRadius = {
  none: "0",
  sm: "4px",
  md: "8px",
  lg: "12px",
  full: "9999px",
} as const;

export const timing = {
  fast: "200ms",
  normal: "300ms",
  slow: "500ms",
  slower: "800ms",
} as const;

export const easing = {
  easeInOut: "cubic-bezier(0.4, 0, 0.2, 1)",
  easeOut: "cubic-bezier(0, 0, 0.2, 1)",
  easeIn: "cubic-bezier(0.4, 0, 1, 1)",
  easeLinear: "linear",
} as const;

// Tailwind's defaults already match these (md: 768px, lg: 1024px).
// Mobile is the base style, so there is no max-width override.
export const breakpoints = {
  tablet: "768px",
  desktop: "1024px",
} as const;
