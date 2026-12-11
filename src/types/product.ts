import type { StaticImageData } from "next/image";
import type { Localized } from "./i18n";

export type ProductAccent = "health" | "manifest";

export interface ProductScreenshot {
  image: StaticImageData;
  alt: Localized;
}

export interface ProductFeature {
  title: Localized;
  description: Localized;
}

export interface TechGroup {
  label: Localized;
  items: string[];
}

export interface Product {
  /** Used as the section anchor, e.g. /#health-tracker-ai */
  slug: string;
  name: string;
  category: Localized;
  tagline: Localized;
  description: Localized;
  /** Google Play application id, e.g. "com.pdfaicli" */
  playPackageId: string;
  icon: StaticImageData;
  accent: ProductAccent;
  /** Screenshot shown in the hero preview. */
  heroScreenshot: StaticImageData;
  features: ProductFeature[];
  tech: TechGroup[];
  screenshots: ProductScreenshot[];
  /** Short honest note shown under the product (e.g. not medical advice). */
  note?: Localized;
  /** Optional public repository; leave undefined while the repo is private. */
  repositoryUrl?: string;
}
