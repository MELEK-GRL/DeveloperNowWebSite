"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { Dictionary } from "@/i18n";
import type { Locale } from "@/types/i18n";

interface LocaleContextValue {
  locale: Locale;
  dict: Dictionary;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

/** Gives client components the current language and its copy. */
export function LocaleProvider({ locale, dict, children }: LocaleContextValue & { children: ReactNode }) {
  return <LocaleContext.Provider value={{ locale, dict }}>{children}</LocaleContext.Provider>;
}

export function useLocale(): LocaleContextValue {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale must be used inside <LocaleProvider>");
  return ctx;
}
