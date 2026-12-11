"use client";

import Image from "next/image";
import { useRef } from "react";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi2";
import { useLocale } from "@/components/providers/LocaleProvider";
import type { Product } from "@/types/product";

/** Horizontally scrollable strip of real Google Play screenshots. */
export default function ScreenshotGallery({ product }: { product: Product }) {
  const { dict, locale } = useLocale();
  const track = useRef<HTMLUListElement>(null);

  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: reduce ? "auto" : "smooth" });
  };

  const headingId = `${product.slug}-screens`;

  return (
    <div className="mt-12">
      <div className="mb-4 flex items-center justify-between gap-4">
        <h4 id={headingId} className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-600">
          {dict.products.screenshotsLabel}
        </h4>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => scroll(-1)}
            aria-label={dict.a11y.previous}
            aria-controls={`${product.slug}-track`}
            className="inline-flex size-10 items-center justify-center rounded-full bg-surface text-ink-800 ring-1 ring-line transition-colors hover:bg-lavender-50"
          >
            <HiChevronLeft aria-hidden className="size-4" />
          </button>
          <button
            type="button"
            onClick={() => scroll(1)}
            aria-label={dict.a11y.next}
            aria-controls={`${product.slug}-track`}
            className="inline-flex size-10 items-center justify-center rounded-full bg-surface text-ink-800 ring-1 ring-line transition-colors hover:bg-lavender-50"
          >
            <HiChevronRight aria-hidden className="size-4" />
          </button>
        </div>
      </div>
      <ul
        id={`${product.slug}-track`}
        ref={track}
        aria-labelledby={headingId}
        tabIndex={0}
        className="scrollbar-none -mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-6 px-6 pb-2 sm:-mx-10 sm:scroll-px-10 sm:px-10"
      >
        {product.screenshots.map((shot) => (
          <li key={shot.image.src} className="w-40 shrink-0 snap-start sm:w-48 lg:w-52">
            <Image
              src={shot.image}
              alt={shot.alt[locale]}
              loading="lazy"
              sizes="(min-width: 1024px) 208px, (min-width: 640px) 192px, 160px"
              className="h-auto w-full rounded-2xl bg-lavender-50 ring-1 ring-line"
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
