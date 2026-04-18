"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";

import { Button } from "@/components/ui/Button";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { useApplicationForm } from "@/store/FormContext";

// Ref comes from ?ref= so a bookmark still works. Clears saved draft on load.
export function SuccessContent() {
  const { t } = useTranslation();
  const searchParams = useSearchParams();
  const ref = searchParams.get("ref");
  const { resetApplication } = useApplicationForm().actions;

  useEffect(() => {
    resetApplication();
  }, [resetApplication]);

  return (
    <section className="mx-auto w-full max-w-xl rounded-2xl bg-white p-6 text-center shadow-sm ring-1 ring-slate-200 sm:p-10">
      <div className="flex items-center justify-between">
        <span aria-hidden className="text-3xl">
          ✅
        </span>
        <LanguageSwitcher />
      </div>

      <h1 className="mt-4 text-2xl font-bold text-slate-900 sm:text-3xl">
        {t("success.title")}
      </h1>
      <p className="mt-2 text-sm text-slate-600">{t("success.description")}</p>

      {ref ? (
        <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm text-slate-700">
          <span className="font-semibold">{t("success.reference")}:</span>
          <code className="font-mono text-slate-900">{ref}</code>
        </div>
      ) : null}

      <p className="mt-4 text-xs text-slate-500">{t("success.note")}</p>

      <div className="mt-8 flex items-center justify-center gap-3">
        <Link href="/apply">
          <Button variant="primary">{t("buttons.restart")}</Button>
        </Link>
      </div>
    </section>
  );
}
