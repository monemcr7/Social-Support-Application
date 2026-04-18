"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";

import { TextArea } from "@/components/ui/TextArea";
import { useApplicationForm } from "@/store/FormContext";
import { cn } from "@/utils/cn";

import { AIHelperButton } from "./AIHelperButton";
import { buildStep3Schema, type Step3Schema } from "./schemas";
import type { Step3Data, Step3Field } from "./types";

interface Step3FormProps {
  formId: string;
  onValid: (values: Step3Data) => void;
}

// Long text fields + per-field AI helper (current value sent for edits, not blind replace).
export function Step3Form({ formId, onValid }: Step3FormProps) {
  const { t } = useTranslation();
  const persisted = useApplicationForm().state.data.step3;

  const schema = buildStep3Schema(t);
  const { control, handleSubmit, setValue } = useForm<Step3Schema>({
    resolver: zodResolver(schema),
    defaultValues: persisted,
    mode: "onBlur",
  });

  const fields: Array<{
    name: Step3Field;
    label: string;
    placeholder: string;
    hint: string;
  }> = [
    {
      name: "financialSituation",
      label: t("step3.fields.financialSituation.label"),
      placeholder: t("step3.fields.financialSituation.placeholder"),
      hint: t("step3.fields.financialSituation.aiPromptHint"),
    },
    {
      name: "employmentCircumstances",
      label: t("step3.fields.employmentCircumstances.label"),
      placeholder: t("step3.fields.employmentCircumstances.placeholder"),
      hint: t("step3.fields.employmentCircumstances.aiPromptHint"),
    },
    {
      name: "reasonForApplying",
      label: t("step3.fields.reasonForApplying.label"),
      placeholder: t("step3.fields.reasonForApplying.placeholder"),
      hint: t("step3.fields.reasonForApplying.aiPromptHint"),
    },
  ];

  return (
    <form
      id={formId}
      onSubmit={handleSubmit((values) => onValid(values))}
      className="flex flex-col gap-5"
      noValidate
    >
      {fields.map((field) => (
        <Controller
          key={field.name}
          control={control}
          name={field.name}
          render={({ field: rhf, fieldState }) => {
            const errorMsg = fieldState.error?.message;
            const hasError = !!errorMsg;
            const describedBy = `${rhf.name}-${hasError ? "err" : "hint"}`;

            return (
              <div className="flex flex-col gap-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label
                    htmlFor={rhf.name}
                    className="text-sm font-medium text-slate-800"
                  >
                    {field.label}
                    <span className="ms-1 text-red-600" aria-hidden>
                      *
                    </span>
                  </label>
                  <AIHelperButton
                    fieldLabel={field.label}
                    fieldHint={field.hint}
                    currentValue={rhf.value ?? ""}
                    onAccept={(text) =>
                      setValue(rhf.name, text, {
                        shouldDirty: true,
                        shouldValidate: true,
                      })
                    }
                  />
                </div>
                <TextArea
                  id={rhf.name}
                  name={rhf.name}
                  value={rhf.value ?? ""}
                  onBlur={rhf.onBlur}
                  onChange={rhf.onChange}
                  ref={rhf.ref}
                  placeholder={field.placeholder}
                  rows={6}
                  hasError={hasError}
                  aria-invalid={hasError || undefined}
                  aria-describedby={describedBy}
                />
                <p
                  id={describedBy}
                  className={cn(
                    "text-xs",
                    hasError ? "text-red-600 font-medium" : "text-slate-500",
                  )}
                  role={hasError ? "alert" : undefined}
                >
                  {hasError ? errorMsg : field.hint}
                </p>
              </div>
            );
          }}
        />
      ))}
    </form>
  );
}
