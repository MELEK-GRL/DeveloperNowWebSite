import type { ReactNode } from "react";
import { fontVariables } from "@/theme/fonts";
import type { Locale } from "@/types/i18n";

/** <html>/<body> shell shared by the English and Turkish root layouts. */
export default function RootDocument({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <html lang={locale} className={fontVariables}>
      <body>
        {/* Enables scroll-reveal styles only when JavaScript runs (before content paints). */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        {children}
      </body>
    </html>
  );
}
