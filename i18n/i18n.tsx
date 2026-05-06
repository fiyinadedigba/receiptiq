"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import en from "./en.json";
import de from "./de.json";

export type Locale = "en" | "de";
type Dict = typeof en;

const SUPPORTED: Locale[] = ["en", "de"];
const STORAGE_KEY = "receiptiq.locale";

function normalizeLocale(input: string | null | undefined): Locale | null {
  if (!input) return null;
  const lc = input.toLowerCase();
  if (lc.startsWith("de")) return "de";
  if (lc.startsWith("en")) return "en";
  return null;
}

function detectLocale(): Locale {
  const fromStorage =
    typeof window !== "undefined" ? normalizeLocale(window.localStorage.getItem(STORAGE_KEY)) : null;
  if (fromStorage) return fromStorage;

  const fromNavigator =
    typeof navigator !== "undefined" ? normalizeLocale(navigator.language) : null;
  if (fromNavigator) return fromNavigator;

  return "en";
}

const DICTS: Record<Locale, Dict> = { en, de };

type I18nContextValue = {
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: (key: string, params?: Record<string, string | number>) => string;
  supported: Locale[];
};

const I18nContext = createContext<I18nContextValue | null>(null);

function getByPath(obj: any, path: string): unknown {
  return path.split(".").reduce((acc, part) => (acc ? acc[part] : undefined), obj);
}

function interpolate(template: string, params?: Record<string, string | number>) {
  if (!params) return template;
  return template.replace(/\{(\w+)\}/g, (_, name: string) => String(params[name] ?? `{${name}}`));
}

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");

  useEffect(() => {
    setLocaleState(detectLocale());
  }, []);

  const setLocale = (l: Locale) => {
    if (!SUPPORTED.includes(l)) return;
    setLocaleState(l);
    try {
      window.localStorage.setItem(STORAGE_KEY, l);
    } catch {
      // ignore storage failures (private mode, etc.)
    }
  };

  const value = useMemo<I18nContextValue>(() => {
    const dict = DICTS[locale] ?? DICTS.en;
    const t = (key: string, params?: Record<string, string | number>) => {
      const raw = getByPath(dict, key);
      if (typeof raw === "string") return interpolate(raw, params);
      const fallback = getByPath(DICTS.en, key);
      if (typeof fallback === "string") return interpolate(fallback, params);
      return key;
    };

    return { locale, setLocale, t, supported: SUPPORTED };
  }, [locale]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}
