"use client";

import { useEffect, useSyncExternalStore, type ReactNode } from "react";
import { I18nextProvider } from "react-i18next";

import i18n from "./config";
import { DEFAULT_LOCALE, RTL_LOCALES, SUPPORTED_LOCALES, type Locale } from "@/utils/constants";

function resolveLocale(raw: string | undefined): Locale {
  if (!raw) return DEFAULT_LOCALE;
  const base = raw.split("-")[0] as Locale;
  return SUPPORTED_LOCALES.includes(base) ? base : DEFAULT_LOCALE;
}

function subscribe() {
  // no-op subscribe — we only need getServerSnapshot vs getSnapshot
  return () => {};
}

// useSyncExternalStore: flip to client without setting state in an effect.
function useIsMounted(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}

// Don't render I18next tree until mounted so saved lang/dir don't flash wrong HTML.
export function I18nProvider({ children }: { children: ReactNode }) {
  const mounted = useIsMounted();

  useEffect(() => {
    const applyDirection = (lng: string) => {
      const locale = resolveLocale(lng);
      const dir = RTL_LOCALES.includes(locale) ? "rtl" : "ltr";
      if (typeof document !== "undefined") {
        document.documentElement.lang = locale;
        document.documentElement.dir = dir;
      }
    };

    applyDirection(i18n.language);
    i18n.on("languageChanged", applyDirection);

    return () => {
      i18n.off("languageChanged", applyDirection);
    };
  }, []);

  if (!mounted) return null;

  return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>;
}
