/**
 * Single source of truth for the DeveloperNow color palette.
 * Tailwind reads these values through tailwind.config.ts, so use classes such
 * as `bg-ink-900`, `text-lavender-600` or `border-line` in components.
 * Never hard-code hex values elsewhere.
 */
export const colors = {
  /** Deep navy / charcoal: headings, dark sections, primary buttons. */
  ink: {
    950: "#0A0E22",
    900: "#0F1530",
    800: "#1A2142",
    700: "#2A3258",
    600: "#454D73",
    500: "#5A6185",
  },
  /** Soft lavender accents. 600/700 are safe for text on white (AA). */
  lavender: {
    50: "#F5F3FE",
    100: "#ECE8FD",
    200: "#DAD2FB",
    300: "#C2B5F7",
    400: "#A493F0",
    500: "#8A75E6",
    600: "#6E57D4",
    700: "#5842B4",
  },
  /** Light neutrals for backgrounds and surfaces. */
  canvas: "#F8F7FC",
  surface: "#FFFFFF",
  line: "#E7E4F1",
  muted: "#5A6080",
  /** Accents used sparingly, matching each product's own app icon. */
  product: {
    health: "#7B5CE0",
    manifest: "#D9A0B5",
  },
} as const;

export type Colors = typeof colors;
