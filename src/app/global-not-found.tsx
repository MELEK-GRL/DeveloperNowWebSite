import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { LogoMark } from "@/components/ui/Logo";
import en from "@/i18n/dictionaries/en";
import tr from "@/i18n/dictionaries/tr";
import { fontVariables } from "@/theme/fonts";

export const metadata: Metadata = {
  title: `404 — ${en.notFound.title} | DeveloperNow`,
  robots: { index: false },
};

/** Exported as 404.html; shown for any unknown URL. Bilingual on purpose. */
export default function GlobalNotFound() {
  return (
    <html lang="en" className={fontVariables}>
      <body>
        <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
          <LogoMark size={48} />
          <p className="mt-8 font-display text-6xl font-semibold text-lavender-600">404</p>
          <h1 className="mt-4 font-display text-2xl font-semibold text-ink-900">{en.notFound.title}</h1>
          <p className="mt-2 max-w-md text-muted">{en.notFound.text}</p>
          <p lang="tr" className="mt-1 max-w-md text-sm text-muted">
            {tr.notFound.text}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/" className="rounded-full bg-ink-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-ink-800">
              {en.notFound.home}
            </Link>
            <Link
              href="/tr/"
              lang="tr"
              className="rounded-full bg-surface px-5 py-2.5 text-sm font-semibold text-ink-900 ring-1 ring-line hover:bg-lavender-50"
            >
              {tr.notFound.home}
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
