"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { siteMeta } from "./content";
import type { Lang } from "./types";

const STORAGE_KEY = "tong-portfolio-lang";
const listeners = new Set<() => void>();

type LanguageContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

function emit() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("popstate", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("popstate", listener);
  };
}

function readStoredLang(): Lang | null {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "en" || stored === "th") return stored;
  } catch {
    return null;
  }
  return null;
}

function readUrlLang(): Lang | null {
  const value = new URLSearchParams(window.location.search).get("lang");
  if (value === "en" || value === "th") return value;
  return null;
}

function getSnapshot(): Lang {
  return readUrlLang() ?? readStoredLang() ?? "en";
}

function getServerSnapshot(): Lang {
  return "en";
}

function persistLang(lang: Lang) {
  try {
    window.localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // Ignore private-mode storage failures.
  }

  const url = new URL(window.location.href);
  if (lang === "th") {
    url.searchParams.set("lang", "th");
  } else {
    url.searchParams.delete("lang");
  }
  window.history.replaceState({}, "", url);
  document.documentElement.lang = lang;
  emit();
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const lang = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    persistLang(next);
  }, []);

  const value = useMemo(() => ({ lang, setLang }), [lang, setLang]);

  return (
    <LanguageContext.Provider value={value}>
      <title>{siteMeta.title[lang]}</title>
      <meta name="description" content={siteMeta.description[lang]} />
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
}
