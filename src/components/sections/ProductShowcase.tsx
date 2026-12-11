"use client";

import Image from "next/image";
import { HiCheck, HiOutlineInformationCircle } from "react-icons/hi2";
import Chip from "@/components/ui/Chip";
import { format } from "@/i18n";
import GooglePlayButton from "@/components/ui/GooglePlayButton";
import { useLocale } from "@/components/providers/LocaleProvider";
import type { Product } from "@/types/product";
import ScreenshotGallery from "./ScreenshotGallery";

const accentBar: Record<Product["accent"], string> = {
  health: "from-product-health via-lavender-400 to-lavender-200",
  manifest: "from-product-manifest via-lavender-300 to-lavender-100",
};

export default function ProductShowcase({ product }: { product: Product }) {
  const { dict, locale } = useLocale();
  const t = dict.products;
  const titleId = `${product.slug}-title`;

  return (
    <article
      id={product.slug}
      aria-labelledby={titleId}
      className="reveal relative scroll-mt-24 overflow-hidden rounded-[2rem] bg-surface p-6 shadow-sm shadow-ink-900/5 ring-1 ring-line sm:p-10"
    >
      <div aria-hidden className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${accentBar[product.accent]}`} />

      <header className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-5">
          <Image
            src={product.icon}
            alt={format(dict.a11y.appIcon, { name: product.name })}
            width={72}
            height={72}
            className="size-16 shrink-0 rounded-2xl bg-white object-contain shadow-md shadow-ink-900/10 ring-1 ring-line sm:size-[4.5rem]"
          />
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-lavender-700">{product.category[locale]}</p>
            <h3 id={titleId} className="mt-1 font-display text-2xl font-semibold tracking-tight text-ink-900 sm:text-3xl">
              {product.name}
            </h3>
            <p className="mt-1 text-sm text-muted sm:text-base">{product.tagline[locale]}</p>
          </div>
        </div>
        <div className="shrink-0">
          <GooglePlayButton
            packageId={product.playPackageId}
            locale={locale}
            label={t.playCta}
            caption={t.availableOn}
            productName={product.name}
            newTabLabel={dict.a11y.opensInNewTab}
          />
        </div>
      </header>

      <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <p className="text-base leading-relaxed text-ink-700 text-pretty sm:text-[1.05rem]">{product.description[locale]}</p>

          <h4 className="mt-10 text-xs font-semibold uppercase tracking-[0.16em] text-ink-600">{t.featuresLabel}</h4>
          <ul className="mt-5 grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {product.features.map((f) => (
              <li key={f.title.en} className="flex gap-3">
                <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-lavender-100 text-lavender-700">
                  <HiCheck aria-hidden className="size-3.5" />
                </span>
                <div>
                  <p className="font-semibold text-ink-900">{f.title[locale]}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{f.description[locale]}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <aside className="lg:col-span-5" aria-label={`${product.name} — ${t.techLabel}`}>
          <div className="rounded-2xl bg-canvas p-6 ring-1 ring-line">
            <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-600">{t.techLabel}</h4>
            <div className="mt-5 space-y-5">
              {product.tech.map((group) => (
                <div key={group.label.en}>
                  <p className="mb-2 text-sm font-semibold text-ink-800">{group.label[locale]}</p>
                  <ul className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <Chip key={item}>{item}</Chip>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
          {product.note && (
            <p className="mt-4 flex gap-2 px-1 text-xs leading-relaxed text-muted">
              <HiOutlineInformationCircle aria-hidden className="mt-px size-4 shrink-0 text-lavender-600" />
              {product.note[locale]}
            </p>
          )}
        </aside>
      </div>

      <ScreenshotGallery product={product} />
    </article>
  );
}
