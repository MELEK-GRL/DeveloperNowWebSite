import type { Dictionary } from "@/i18n";
import type { SectionId } from "@/store/slices/uiSlice";

/** Page sections in display order; the header menu is built from this list. */
export const navSections: { id: Exclude<SectionId, "top">; labelKey: keyof Dictionary["nav"] }[] = [
  { id: "founder", labelKey: "founder" },
  { id: "products", labelKey: "products" },
  { id: "engineering", labelKey: "engineering" },
  { id: "vision", labelKey: "vision" },
  { id: "contact", labelKey: "contact" },
];

export const LOCALE_STORAGE_KEY = "dn-locale";
