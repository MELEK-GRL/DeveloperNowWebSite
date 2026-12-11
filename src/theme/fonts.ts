import { Inter, Plus_Jakarta_Sans } from "next/font/google";

/** Body text. latin-ext covers Turkish characters (ç, ğ, ı, ö, ş, ü). */
export const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: "swap",
});

/** Headings. */
export const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin", "latin-ext"],
  variable: "--font-jakarta",
  weight: ["500", "600", "700"],
  display: "swap",
});

export const fontVariables = `${inter.variable} ${jakarta.variable}`;
