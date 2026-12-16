"use client";

import { createContext, useCallback, useContext, useLayoutEffect, useMemo, useState, type ReactNode } from "react";
import { DATA_AM, translate, type Lang, type TKey, type TVars } from "@/data/translations";
import { LANG_STORAGE_KEY } from "@/lib/language";

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  /** UI copy by key in the current language. */
  t: (key: TKey, vars?: TVars) => string;
  /** Translates a fixed data value (category, fuel, weekday, amenity…). */
  td: (value: string) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  // The static HTML is English; a saved choice is applied before the first paint.
  const [lang, setLangState] = useState<Lang>("en");

  useLayoutEffect(() => {
    try {
      if (window.localStorage.getItem(LANG_STORAGE_KEY) === "am") setLangState("am");
    } catch {
      // Storage blocked (private mode): stay on English.
    }
  }, []);

  useLayoutEffect(() => {
    document.documentElement.lang = lang;
    // Reveals the page hidden by LANG_INIT_SCRIPT while Amharic was pending.
    delete document.documentElement.dataset.langPending;
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, next);
    } catch {
      // The choice still applies for this visit.
    }
  }, []);

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      setLang,
      t: (key, vars) => translate(lang, key, vars),
      td: (v) => (lang === "am" ? (DATA_AM[v] ?? v) : v),
    }),
    [lang, setLang],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used inside <LanguageProvider>");
  return ctx;
}
