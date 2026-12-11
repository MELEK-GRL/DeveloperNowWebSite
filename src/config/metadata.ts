import type { Metadata, Viewport } from "next";
import { getDictionary } from "@/i18n";
import { colors } from "@/theme/colors";
import { localeHome, type Locale } from "@/types/i18n";
import { absoluteUrl, siteConfig } from "./site";

const ogLocale: Record<Locale, string> = { en: "en_US", tr: "tr_TR" };

export function buildMetadata(locale: Locale): Metadata {
  const dict = getDictionary(locale);
  const url = absoluteUrl(localeHome[locale]);
  const image = { url: absoluteUrl("/og.png"), width: 1200, height: 630, alt: dict.meta.ogAlt };

  return {
    metadataBase: new URL(siteConfig.url),
    title: dict.meta.title,
    description: dict.meta.description,
    applicationName: siteConfig.name,
    authors: [{ name: siteConfig.founder.name, url: siteConfig.founder.linkedin }],
    creator: siteConfig.founder.name,
    keywords: [
      "DeveloperNow",
      "Melek Gürel",
      "Health Tracker AI",
      "Manifest app",
      "React Native",
      "independent software developer",
      "mobile apps",
      "digital health",
    ],
    alternates: {
      canonical: url,
      languages: {
        en: absoluteUrl(localeHome.en),
        tr: absoluteUrl(localeHome.tr),
        "x-default": absoluteUrl(localeHome.en),
      },
    },
    openGraph: {
      type: "website",
      url,
      siteName: siteConfig.name,
      title: dict.meta.title,
      description: dict.meta.description,
      locale: ogLocale[locale],
      alternateLocale: Object.entries(ogLocale)
        .filter(([l]) => l !== locale)
        .map(([, v]) => v),
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.title,
      description: dict.meta.description,
      images: [image.url],
    },
    robots: { index: true, follow: true },
    formatDetection: { telephone: false },
  };
}

export const viewport: Viewport = {
  themeColor: colors.canvas,
  width: "device-width",
  initialScale: 1,
};
