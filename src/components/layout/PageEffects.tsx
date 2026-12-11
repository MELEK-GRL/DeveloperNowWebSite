"use client";

import { useEffect } from "react";
import { useLocale } from "@/components/providers/LocaleProvider";
import { LOCALE_STORAGE_KEY, navSections } from "@/config/navigation";
import { basePath } from "@/config/site";
import { useAppDispatch } from "@/store/hooks";
import { setActiveSection, type SectionId } from "@/store/slices/uiSlice";
import { localeHome, type Locale } from "@/types/i18n";

/**
 * Non-visual browser behaviour:
 * - reveals `.reveal` elements as they scroll into view,
 * - tracks the visible section in Redux (active header link),
 * - sends returning visitors to the language they chose before.
 */
export default function PageEffects() {
  const dispatch = useAppDispatch();
  const { locale } = useLocale();

  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(LOCALE_STORAGE_KEY);
    } catch {
      /* ignore */
    }
    if (saved && saved !== locale && saved in localeHome) {
      window.location.replace(`${basePath}${localeHome[saved as Locale]}${window.location.hash}`);
    }
  }, [locale]);

  useEffect(() => {
    const items = document.querySelectorAll<HTMLElement>(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const ids: SectionId[] = ["top", ...navSections.map((s) => s.id)];
    const sections = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) dispatch(setActiveSection(entry.target.id as SectionId));
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [dispatch]);

  return null;
}
