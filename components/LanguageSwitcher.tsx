"use client";

import * as React from "react";
import { useI18n, type Locale } from "@/i18n/i18n";
import { cn } from "@/lib/cn";

export function LanguageSwitcher({ className }: { className?: string }) {
  const { locale, setLocale, t, supported } = useI18n();

  return (
    <div className={cn("flex items-center justify-between gap-4", className)}>
      <div className="min-w-0">
        <div className="text-[13px] font-semibold text-zinc-900 dark:text-zinc-50">
          {t("language.label")}
        </div>
        <div className="mt-0.5 text-[13px] text-zinc-600 dark:text-zinc-400">
          {locale === "de" ? t("language.de") : t("language.en")}
        </div>
      </div>

      <div className="inline-flex rounded-2xl border border-zinc-200 bg-white p-1 shadow-sm dark:border-white/10 dark:bg-zinc-950">
        {supported.map((l) => (
          <button
            key={l}
            type="button"
            onClick={() => setLocale(l as Locale)}
            className={cn(
              "h-9 rounded-2xl px-3 text-[13px] font-semibold transition-[background-color,color,box-shadow] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/10 dark:focus-visible:ring-white/10",
              l === locale
                ? "bg-zinc-900 text-white shadow-sm dark:bg-white dark:text-zinc-900"
                : "text-zinc-700 hover:bg-zinc-50 dark:text-zinc-300 dark:hover:bg-white/10",
            )}
          >
            {l === "de" ? t("language.de") : t("language.en")}
          </button>
        ))}
      </div>
    </div>
  );
}

