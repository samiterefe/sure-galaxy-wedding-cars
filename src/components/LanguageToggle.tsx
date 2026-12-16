"use client";

import type { Lang } from "@/data/translations";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";

const OPTIONS: ReadonlyArray<{ value: Lang; label: string; name: string }> = [
  { value: "en", label: "EN", name: "English" },
  { value: "am", label: "አማ", name: "አማርኛ" },
];

export function LanguageToggle({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const { lang, setLang } = useLanguage();
  const dark = tone === "dark";
  return (
    <div
      role="group"
      aria-label="Language / ቋንቋ"
      className={cn("flex h-10 shrink-0 items-center rounded-full border p-1", dark ? "border-white/15" : "border-bone-line bg-white")}
    >
      {OPTIONS.map(({ value, label, name }) => (
        <button
          key={value}
          type="button"
          lang={value}
          onClick={() => setLang(value)}
          aria-pressed={lang === value}
          aria-label={name}
          className={cn(
            "h-full rounded-full px-2.5 text-xs font-semibold transition",
            lang === value
              ? "bg-brass text-ink"
              : dark
                ? "text-white/55 hover:text-paper"
                : "text-graphite hover:text-ink",
          )}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
