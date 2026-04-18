"use client";

import { useTranslation } from "react-i18next";

import { cn } from "@/utils/cn";
import { TOTAL_STEPS } from "@/utils/constants";

interface StepperProps {
  currentStep: number;
}

// Display-only progress (wizard validates before step changes). sm+: steps, xs: bar.
export function Stepper({ currentStep }: StepperProps) {
  const { t } = useTranslation();

  const labels = [
    t("stepper.labels.personal"),
    t("stepper.labels.family"),
    t("stepper.labels.situation"),
  ];

  const percent = Math.round(((currentStep + 1) / TOTAL_STEPS) * 100);

  return (
    <nav aria-label={t("stepper.progress")} className="w-full">
      {/* narrow */}
      <div className="sm:hidden">
        <div className="flex items-center justify-between text-sm text-slate-700">
          <span className="font-medium">
            {t("stepper.step")} {currentStep + 1} {t("stepper.of")} {TOTAL_STEPS}
          </span>
          <span className="text-slate-500">{labels[currentStep]}</span>
        </div>
        <div
          role="progressbar"
          aria-valuenow={percent}
          aria-valuemin={0}
          aria-valuemax={100}
          className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200"
        >
          <div
            className="h-full bg-indigo-600 transition-all duration-300"
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>

      {/* sm+ */}
      <ol className="hidden sm:flex items-center justify-between gap-2">
        {labels.map((label, index) => {
          const status =
            index < currentStep
              ? "complete"
              : index === currentStep
                ? "current"
                : "upcoming";
          return (
            <li key={label} className="flex flex-1 items-center gap-3">
              <div
                aria-current={status === "current" ? "step" : undefined}
                className="flex items-center gap-3"
              >
                <span
                  className={cn(
                    "flex h-8 w-8 flex-none items-center justify-center rounded-full border text-sm font-semibold",
                    status === "complete" &&
                      "border-indigo-600 bg-indigo-600 text-white",
                    status === "current" &&
                      "border-indigo-600 text-indigo-700 bg-indigo-50",
                    status === "upcoming" &&
                      "border-slate-300 text-slate-500 bg-white",
                  )}
                >
                  {status === "complete" ? "✓" : index + 1}
                </span>
                <span
                  className={cn(
                    "text-sm font-medium",
                    status === "upcoming" ? "text-slate-500" : "text-slate-900",
                  )}
                >
                  {label}
                </span>
              </div>
              {index < labels.length - 1 ? (
                <span
                  aria-hidden
                  className={cn(
                    "h-px flex-1",
                    index < currentStep ? "bg-indigo-600" : "bg-slate-200",
                  )}
                />
              ) : null}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
