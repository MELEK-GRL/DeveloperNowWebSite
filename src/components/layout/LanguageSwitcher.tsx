"use client";

import Link from "next/link";
import { useLocale } from "@/components/providers/LocaleProvider";
import { LOCALE_STORAGE_KEY } from "@/config/navigation";
import { localeHome, locales, type Locale } from "@/types/i18n";

/** EN / TR toggle. Each language has its own statically generated page. */
export default function LanguageSwitcher({ onNavigate }: { onNavigate?: () => void }) {
  const { locale, dict } = useLocale();

  const remember = (next: Locale) => {
    try {
      localStorage.setItem(LOCALE_STORAGE_KEY, next);
    } catch {
      /* storage unavailable: ignore */
    }
    onNavigate?.();
  };

  return (
    <div role="group" aria-label={dict.a11y.language} className="flex items-center rounded-full bg-lavender-50 p-1 ring-1 ring-lavender-100">
      {locales.map((code) => {
        const active = code === locale;
        return active ? (
          <span
            key={code}
            aria-current="true"
            className="rounded-full bg-ink-900 px-2.5 py-1 text-xs font-semibold uppercase text-white"
          >
            {code}
          </span>
        ) : (
          <Link
            key={code}
            href={localeHome[code]}
            hrefLang={code}
            lang={code}
            onClick={() => remember(code)}
            aria-label={dict.a11y.switchTo}
            className="rounded-full px-2.5 py-1 text-xs font-semibold uppercase text-ink-600 transition-colors hover:text-ink-900"
          >
            {code}
          </Link>
        );
      })}
    </div>
  );
}
