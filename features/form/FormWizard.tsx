"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useTranslation } from "react-i18next";

import { Button } from "@/components/ui/Button";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { Stepper } from "@/components/ui/Stepper";
import { submitApplication } from "@/services/api/submit";
import { useApplicationForm } from "@/store/FormContext";
import { cn } from "@/utils/cn";
import { TOTAL_STEPS } from "@/utils/constants";

import { Step1Form } from "./Step1Form";
import { Step2Form } from "./Step2Form";
import { Step3Form } from "./Step3Form";
import type { Step1Data, Step2Data, Step3Data } from "./types";

const STEP_FORM_IDS = ["step1-form", "step2-form", "step3-form"] as const;

// Owns step index + nav. Each step is its own RHF form; Next runs submit on the active one only.
export function FormWizard() {
  const { t } = useTranslation();
  const router = useRouter();

  const { state, actions } = useApplicationForm();
  const { currentStep, data, wasRestored } = state;
  const {
    nextStep,
    prevStep,
    updateStep1,
    updateStep2,
    updateStep3,
    acknowledgeRestored,
  } = actions;

  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const formId = STEP_FORM_IDS[currentStep];

  const handleStep1 = (values: Step1Data) => {
    updateStep1(values);
    nextStep();
  };
  const handleStep2 = (values: Step2Data) => {
    updateStep2(values);
    nextStep();
  };
  const handleStep3 = async (values: Step3Data) => {
    updateStep3(values);
    setSubmitting(true);
    setSubmitError(null);
    try {
      // closure `data` is pre-step3 dispatch; merge fresh step3 for submit
      const res = await submitApplication({ ...data, step3: values });
      router.push(`/success?ref=${encodeURIComponent(res.referenceId)}`);
    } catch (err) {
      setSubmitting(false);
      setSubmitError((err as Error)?.message ?? "Submission failed");
    }
  };

  const isLast = currentStep === TOTAL_STEPS - 1;

  return (
    <section className="mx-auto w-full max-w-3xl rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 sm:p-8">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex-1">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            {t("app.title")}
          </h1>
          <p className="mt-1 text-sm text-slate-600">{t("app.subtitle")}</p>
        </div>
        <LanguageSwitcher />
      </header>

      <div className="mt-6">
        <Stepper currentStep={currentStep} />
      </div>

      {wasRestored ? (
        <div
          role="status"
          className="mt-5 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900 flex items-start justify-between gap-3"
        >
          <div>
            <p className="font-medium">{t("banner.restoredTitle")}</p>
            <p className="text-amber-800/90">{t("banner.restoredBody")}</p>
          </div>
          <button
            onClick={acknowledgeRestored}
            className="text-amber-900 hover:text-amber-950 text-sm underline"
            type="button"
          >
            ✕
          </button>
        </div>
      ) : null}

      <div className="mt-6">
        <h2 className="text-lg font-semibold text-slate-900">
          {
            [
              t("step1.title"),
              t("step2.title"),
              t("step3.title"),
            ][currentStep]
          }
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          {
            [
              t("step1.description"),
              t("step2.description"),
              t("step3.description"),
            ][currentStep]
          }
        </p>

        <div className="mt-5">
          <div className={cn(currentStep === 0 ? "block" : "hidden")}>
            <Step1Form formId={STEP_FORM_IDS[0]} onValid={handleStep1} />
          </div>
          <div className={cn(currentStep === 1 ? "block" : "hidden")}>
            <Step2Form formId={STEP_FORM_IDS[1]} onValid={handleStep2} />
          </div>
          <div className={cn(currentStep === 2 ? "block" : "hidden")}>
            <Step3Form formId={STEP_FORM_IDS[2]} onValid={handleStep3} />
          </div>
        </div>
      </div>

      {submitError ? (
        <p role="alert" className="mt-4 text-sm text-red-600">
          {submitError}
        </p>
      ) : null}

      <div className="mt-8 flex items-center justify-between gap-3">
        <Button
          type="button"
          variant="secondary"
          onClick={prevStep}
          disabled={currentStep === 0 || submitting}
        >
          {t("buttons.back")}
        </Button>

        <Button
          type="submit"
          form={formId}
          variant="primary"
          isLoading={submitting}
        >
          {isLast
            ? submitting
              ? t("buttons.submitting")
              : t("buttons.submit")
            : t("buttons.next")}
        </Button>
      </div>
    </section>
  );
}
