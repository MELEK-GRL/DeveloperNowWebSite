"use client";

import Image from "next/image";
import { HiArrowRight } from "react-icons/hi2";
import Container from "@/components/ui/Container";
import { useLocale } from "@/components/providers/LocaleProvider";
import { format } from "@/i18n";
import { useAppSelector } from "@/store/hooks";
import { selectProducts } from "@/store/selectors";

export default function Hero() {
  const { dict, locale } = useLocale();
  const products = useAppSelector(selectProducts);
  const t = dict.hero;

  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate overflow-hidden">
      {/* Soft background: lavender glow + faint dot grid */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 right-[-10%] h-[36rem] w-[36rem] rounded-full bg-lavender-200/60 blur-3xl" />
        <div className="absolute -bottom-48 left-[-15%] h-[30rem] w-[30rem] rounded-full bg-lavender-100/80 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(var(--color-lavender-200)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_bottom,black,transparent_75%)] opacity-60" />
      </div>

      <Container className="grid items-center gap-14 pb-16 pt-14 sm:pt-20 lg:grid-cols-12 lg:gap-10 lg:pb-24 lg:pt-24">
        <div className="lg:col-span-7">
          <p className="reveal inline-flex items-center gap-2 rounded-full bg-surface/80 px-3.5 py-1.5 text-xs font-medium text-ink-600 ring-1 ring-line backdrop-blur">
            <span aria-hidden className="size-1.5 rounded-full bg-lavender-500" />
            {t.eyebrow}
          </p>

          <h1
            id="hero-title"
            className="reveal mt-6 font-display text-[2.4rem] font-semibold leading-[1.08] tracking-tight text-ink-900 text-balance sm:text-5xl lg:text-[3.6rem]"
          >
            {t.title}
          </h1>

          <p className="reveal mt-6 max-w-xl text-lg leading-relaxed text-muted text-pretty">{t.subtitle}</p>

          <div className="reveal mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            {products.map((product, i) => (
              <a
                key={product.slug}
                href={`#${product.slug}`}
                className={`group inline-flex min-h-12 items-center justify-center gap-3 rounded-full py-2 pl-2 pr-5 text-sm font-semibold transition-colors ${
                  i === 0
                    ? "bg-ink-900 text-white hover:bg-ink-800"
                    : "bg-surface text-ink-900 ring-1 ring-line hover:bg-lavender-50 hover:ring-lavender-300"
                }`}
              >
                <Image src={product.icon} alt="" width={32} height={32} className="size-8 rounded-full bg-white object-contain p-0.5" />
                {format(t.explore, { name: product.name })}
                <HiArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
              </a>
            ))}
          </div>

          <p className="reveal mt-8 flex items-center gap-3 text-sm text-ink-600">
            <span
              aria-hidden
              className="inline-flex size-9 items-center justify-center rounded-full bg-gradient-to-br from-lavender-300 to-lavender-500 font-display text-xs font-semibold text-white"
            >
              MG
            </span>
            {t.founderLine}
          </p>
        </div>

        {/* Real Google Play screenshots of each app */}
        <div className="reveal lg:col-span-5" role="group" aria-label={t.previewLabel}>
          <div className="relative mx-auto flex max-w-md items-start justify-center gap-4 sm:gap-6">
            {products.slice(0, 2).map((product, i) => (
              <a
                key={product.slug}
                href={`#${product.slug}`}
                className={`group relative w-1/2 max-w-[13rem] ${i === 1 ? "mt-12" : ""}`}
              >
                <div className="overflow-hidden rounded-[1.6rem] bg-surface p-1.5 shadow-xl shadow-ink-900/10 ring-1 ring-line transition-transform duration-500 group-hover:-translate-y-1">
                  <Image
                    src={product.heroScreenshot}
                    alt={`${product.name}: ${
                      product.screenshots.find((s) => s.image === product.heroScreenshot)?.alt[locale] ?? ""
                    }`}
                    priority
                    sizes="(min-width: 1024px) 208px, 45vw"
                    className="h-auto w-full rounded-[1.25rem]"
                  />
                </div>
                <span className="mt-3 flex items-center justify-center gap-2 text-xs font-semibold text-ink-700">
                  <Image src={product.icon} alt="" width={20} height={20} className="size-5 rounded-md object-contain" />
                  {product.name}
                </span>
              </a>
            ))}
          </div>
        </div>
      </Container>

      <Container className="pb-16 lg:pb-20">
        <ul className="reveal grid gap-px overflow-hidden rounded-2xl bg-line ring-1 ring-line sm:grid-cols-3">
          {t.facts.map((fact) => (
            <li key={fact.label} className="flex items-center gap-4 bg-surface/90 px-6 py-5">
              <span className="font-display text-3xl font-semibold text-lavender-600">{fact.value}</span>
              <span className="text-sm leading-snug text-ink-600">{fact.label}</span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
