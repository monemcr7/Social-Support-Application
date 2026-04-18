"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import type { z } from "zod";

import { Field } from "@/components/ui/Field";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { useApplicationForm } from "@/store/FormContext";

import { buildStep2Schema } from "./schemas";
import type { Step2Data } from "./types";

interface Step2FormProps {
  formId: string;
  onValid: (values: Step2Data) => void;
}

export function Step2Form({ formId, onValid }: Step2FormProps) {
  const { t } = useTranslation();
  const persisted = useApplicationForm().state.data.step2;

  const schema = buildStep2Schema(t);
  // z.coerce: DOM gives strings; output types are numbers — split input/output for RHF.
  type FormInput = z.input<typeof schema>;
  type FormOutput = z.output<typeof schema>;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormInput, unknown, FormOutput>({
    resolver: zodResolver(schema),
    defaultValues: persisted as FormInput,
    mode: "onBlur",
  });

  const maritalOptions = [
    { value: "single", label: t("step2.fields.maritalStatus.options.single") },
    { value: "married", label: t("step2.fields.maritalStatus.options.married") },
    { value: "divorced", label: t("step2.fields.maritalStatus.options.divorced") },
    { value: "widowed", label: t("step2.fields.maritalStatus.options.widowed") },
  ];

  const employmentOptions = [
    { value: "employed", label: t("step2.fields.employmentStatus.options.employed") },
    { value: "self_employed", label: t("step2.fields.employmentStatus.options.self_employed") },
    { value: "unemployed", label: t("step2.fields.employmentStatus.options.unemployed") },
    { value: "student", label: t("step2.fields.employmentStatus.options.student") },
    { value: "retired", label: t("step2.fields.employmentStatus.options.retired") },
  ];

  const housingOptions = [
    { value: "owned", label: t("step2.fields.housingStatus.options.owned") },
    { value: "rented", label: t("step2.fields.housingStatus.options.rented") },
    { value: "family", label: t("step2.fields.housingStatus.options.family") },
    { value: "homeless", label: t("step2.fields.housingStatus.options.homeless") },
  ];

  return (
    <form
      id={formId}
      onSubmit={handleSubmit((values) => onValid(values as Step2Data))}
      className="grid grid-cols-1 gap-4 md:grid-cols-2"
      noValidate
    >
      <Field
        label={t("step2.fields.maritalStatus.label")}
        error={errors.maritalStatus?.message}
        required
      >
        {(a) => (
          <Select
            {...a}
            {...register("maritalStatus")}
            options={maritalOptions}
            placeholder="—"
            hasError={!!errors.maritalStatus}
          />
        )}
      </Field>

      <Field
        label={t("step2.fields.dependents.label")}
        error={errors.dependents?.message}
        required
      >
        {(a) => (
          <Input
            {...a}
            {...register("dependents")}
            type="number"
            min={0}
            max={30}
            inputMode="numeric"
            placeholder={t("step2.fields.dependents.placeholder")}
            hasError={!!errors.dependents}
          />
        )}
      </Field>

      <Field
        label={t("step2.fields.employmentStatus.label")}
        error={errors.employmentStatus?.message}
        required
      >
        {(a) => (
          <Select
            {...a}
            {...register("employmentStatus")}
            options={employmentOptions}
            placeholder="—"
            hasError={!!errors.employmentStatus}
          />
        )}
      </Field>

      <Field
        label={t("step2.fields.monthlyIncome.label")}
        error={errors.monthlyIncome?.message}
        required
      >
        {(a) => (
          <Input
            {...a}
            {...register("monthlyIncome")}
            type="number"
            min={0}
            inputMode="decimal"
            placeholder={t("step2.fields.monthlyIncome.placeholder")}
            hasError={!!errors.monthlyIncome}
          />
        )}
      </Field>

      <Field
        label={t("step2.fields.housingStatus.label")}
        error={errors.housingStatus?.message}
        required
        className="md:col-span-2"
      >
        {(a) => (
          <Select
            {...a}
            {...register("housingStatus")}
            options={housingOptions}
            placeholder="—"
            hasError={!!errors.housingStatus}
          />
        )}
      </Field>
    </form>
  );
}
