import { FaGooglePlay } from "react-icons/fa";
import { playStoreUrl } from "@/data/products";
import type { Locale } from "@/types/i18n";

interface GooglePlayButtonProps {
  packageId: string;
  locale: Locale;
  label: string;
  caption: string;
  productName: string;
  newTabLabel: string;
  tone?: "dark" | "light";
}

export default function GooglePlayButton({
  packageId,
  locale,
  label,
  caption,
  productName,
  newTabLabel,
  tone = "dark",
}: GooglePlayButtonProps) {
  const dark = tone === "dark";
  return (
    <a
      href={playStoreUrl(packageId, locale)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${productName} — ${label} ${newTabLabel}`}
      className={`group inline-flex min-h-12 items-center gap-3 rounded-xl px-4 py-2 transition-colors duration-200 ${
        dark ? "bg-ink-900 text-white hover:bg-ink-800" : "bg-white text-ink-900 hover:bg-lavender-50"
      }`}
    >
      <FaGooglePlay aria-hidden className={`size-5 shrink-0 ${dark ? "text-lavender-300" : "text-lavender-600"}`} />
      <span className="flex flex-col leading-tight">
        <span className={`text-[0.65rem] font-medium uppercase tracking-wider ${dark ? "text-lavender-200/80" : "text-muted"}`}>
          {caption}
        </span>
        <span className="text-sm font-semibold">{label}</span>
      </span>
    </a>
  );
}
