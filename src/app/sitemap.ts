import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/config/site";
import { localeHome, locales } from "@/types/i18n";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(locales.map((l) => [l, absoluteUrl(localeHome[l])]));
  return locales.map((locale) => ({
    url: absoluteUrl(localeHome[locale]),
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: locale === "en" ? 1 : 0.9,
    alternates: { languages },
  }));
}
