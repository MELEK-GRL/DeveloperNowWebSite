"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { FaGithub, FaGooglePlay, FaLinkedin } from "react-icons/fa";
import { HiOutlineEnvelope, HiOutlineMapPin } from "react-icons/hi2";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { useLocale } from "@/components/providers/LocaleProvider";
import { siteConfig } from "@/config/site";
import { playStoreUrl } from "@/data/products";
import { useAppSelector } from "@/store/hooks";
import { selectProducts } from "@/store/selectors";

function Row({ icon, label, labelLang, children }: { icon: ReactNode; label: string; labelLang?: string; children: ReactNode }) {
  return (
    <li className="flex items-center gap-4 py-4">
      <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-white/5 text-lavender-300 ring-1 ring-white/10">
        {icon}
      </span>
      <div className="min-w-0">
        <p lang={labelLang} className="text-xs font-medium uppercase tracking-wider text-lavender-200/60">
          {label}
        </p>
        <div className="truncate text-base font-medium text-white">{children}</div>
      </div>
    </li>
  );
}

const linkClass = "underline-offset-4 hover:text-lavender-300 hover:underline";

export default function Contact() {
  const { dict, locale } = useLocale();
  const products = useAppSelector(selectProducts);
  const t = dict.contact;
  const { founder } = siteConfig;
  const newTab = { target: "_blank", rel: "noopener noreferrer" } as const;

  return (
    <section id="contact" aria-labelledby="contact-title" className="pb-20 sm:pb-28">
      <Container>
        <div className="relative isolate overflow-hidden rounded-[2rem] bg-ink-900 px-6 py-12 sm:px-12 sm:py-16">
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-lavender-500/25 blur-3xl" />
            <div className="absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-lavender-300/10 blur-3xl" />
          </div>

          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <SectionHeading id="contact-title" eyebrow={t.eyebrow} title={t.title} intro={t.text} tone="dark" />
              <p className="reveal mt-8 font-display text-xl font-semibold text-white">{founder.name}</p>
              <p className="reveal text-sm text-lavender-100/70">{dict.founder.role}</p>
            </div>

            <div className="reveal">
              <ul className="divide-y divide-white/10">
                <Row icon={<HiOutlineEnvelope aria-hidden className="size-5" />} label={t.email}>
                  <a href={`mailto:${founder.email}`} className={linkClass}>
                    {founder.email}
                  </a>
                </Row>
                <Row icon={<FaLinkedin aria-hidden className="size-5" />} label={t.linkedin} labelLang="en">
                  <a href={founder.linkedin} {...newTab} className={linkClass}>
                    {founder.name}
                    <span className="sr-only"> {dict.a11y.opensInNewTab}</span>
                  </a>
                </Row>
                <Row icon={<FaGithub aria-hidden className="size-5" />} label={t.github} labelLang="en">
                  <a href={founder.github} {...newTab} className={linkClass}>
                    github.com/{founder.githubHandle}
                    <span className="sr-only"> {dict.a11y.opensInNewTab}</span>
                  </a>
                </Row>
                <Row icon={<HiOutlineMapPin aria-hidden className="size-5" />} label={t.location}>
                  {founder.location}
                </Row>
              </ul>

              <h3 className="mt-8 text-xs font-semibold uppercase tracking-[0.16em] text-lavender-200/60">{t.appsTitle}</h3>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {products.map((p) => (
                  <li key={p.slug}>
                    <a
                      href={playStoreUrl(p.playPackageId, locale)}
                      {...newTab}
                      className="flex min-h-14 items-center gap-3 rounded-2xl bg-white/5 p-3 ring-1 ring-white/10 transition-colors hover:bg-white/10"
                    >
                      <Image src={p.icon} alt="" width={40} height={40} className="size-10 rounded-xl bg-white object-contain" />
                      <span className="flex min-w-0 flex-col">
                        <span className="truncate text-sm font-semibold text-white">{p.name}</span>
                        <span className="inline-flex items-center gap-1 text-xs text-lavender-200/70">
                          <FaGooglePlay aria-hidden className="size-3" /> Google Play
                        </span>
                      </span>
                      <span className="sr-only"> {dict.a11y.opensInNewTab}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
