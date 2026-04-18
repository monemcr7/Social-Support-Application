"use client";

import { useTranslation } from "react-i18next";

import { cn } from "@/utils/cn";
import { SUPPORTED_LOCALES, type Locale } from "@/utils/constants";

// en/ar toggle; I18nProvider listens and updates documentElement lang/dir.
export function LanguageSwitcher() {
  const { i18n, t } = useTranslation();
  const active = (i18n.language?.split("-")[0] as Locale) ?? "en";

  return (
    <div
      role="group"
      aria-label={t("app.languageSwitcher")}
      className="inline-flex items-center rounded-full border border-slate-200 bg-white p-0.5 text-xs shadow-sm"
    >
      {SUPPORTED_LOCALES.map((locale) => {
        const isActive = active === locale;
        return (
          <button
            key={locale}
            type="button"
            onClick={() => i18n.changeLanguage(locale)}
            aria-pressed={isActive}
            className={cn(
              "rounded-full px-3 py-1.5 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500",
              isActive
                ? "bg-indigo-600 text-white"
                : "text-slate-600 hover:text-slate-900",
            )}
          >
            {t(`app.languages.${locale}` as const)}
          </button>
        );
      })}
    </div>
  );
}
