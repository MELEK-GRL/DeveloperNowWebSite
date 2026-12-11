import { LocaleProvider } from "@/components/providers/LocaleProvider";
import StoreProvider from "@/components/providers/StoreProvider";
import Contact from "@/components/sections/Contact";
import Engineering from "@/components/sections/Engineering";
import Founder from "@/components/sections/Founder";
import Hero from "@/components/sections/Hero";
import Products from "@/components/sections/Products";
import Vision from "@/components/sections/Vision";
import JsonLd from "@/components/seo/JsonLd";
import { getDictionary } from "@/i18n";
import type { Locale } from "@/types/i18n";
import Footer from "./Footer";
import Header from "./Header";
import PageEffects from "./PageEffects";

/** The single-page site, rendered once per language at build time. */
export default function HomePage({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  return (
    <StoreProvider>
      <LocaleProvider locale={locale} dict={dict}>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink-900 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          {dict.a11y.skipToContent}
        </a>
        <Header />
        <main id="main" tabIndex={-1} className="outline-none">
          <Hero />
          <Founder dict={dict} />
          <Products />
          <Engineering dict={dict} />
          <Vision dict={dict} />
          <Contact />
        </main>
        <Footer dict={dict} />
        <PageEffects />
        <JsonLd locale={locale} />
      </LocaleProvider>
    </StoreProvider>
  );
}
