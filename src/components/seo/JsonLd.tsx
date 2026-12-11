import { absoluteUrl, siteConfig } from "@/config/site";
import { playStoreUrl, products } from "@/data/products";
import { getDictionary } from "@/i18n";
import { localeHome, type Locale } from "@/types/i18n";

const appCategory: Record<string, string> = {
  "health-tracker-ai": "HealthApplication",
  manifest: "LifestyleApplication",
};

/** Structured data: the founder, the website and each app (facts only). */
export default function JsonLd({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const personId = `${absoluteUrl("/")}#founder`;

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: siteConfig.founder.name,
        jobTitle: dict.founder.role,
        email: `mailto:${siteConfig.founder.email}`,
        address: { "@type": "PostalAddress", addressLocality: "İzmir", addressCountry: "TR" },
        sameAs: [siteConfig.founder.github, siteConfig.founder.linkedin],
      },
      {
        "@type": "WebSite",
        name: siteConfig.name,
        url: absoluteUrl(localeHome[locale]),
        inLanguage: locale,
        author: { "@id": personId },
      },
      ...products.map((p) => ({
        "@type": "MobileApplication",
        name: p.name,
        description: p.description[locale],
        operatingSystem: "Android",
        applicationCategory: appCategory[p.slug] ?? "MobileApplication",
        url: playStoreUrl(p.playPackageId, locale),
        author: { "@id": personId },
      })),
    ],
  };

  return (
    <script
      type="application/ld+json"
      // JSON.stringify output is safe here; "<" is escaped to avoid closing the tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
