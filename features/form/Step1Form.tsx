"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";

import { Field } from "@/components/ui/Field";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { useApplicationForm } from "@/store/FormContext";

import { buildStep1Schema, type Step1Schema } from "./schemas";
import type { Step1Data } from "./types";

interface Step1FormProps {
  /** must match outer <Button type="submit" form={...}> */
  formId: string;
  onValid: (values: Step1Data) => void;
}

// Personal details. Defaults from FormContext (localStorage).
export function Step1Form({ formId, onValid }: Step1FormProps) {
  const { t } = useTranslation();
  const persisted = useApplicationForm().state.data.step1;

  const schema = buildStep1Schema(t);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Step1Schema>({
    resolver: zodResolver(schema),
    defaultValues: persisted as Step1Schema,
    mode: "onBlur",
  });

  const genderOptions = [
    { value: "male", label: t("step1.fields.gender.options.male") },
    { value: "female", label: t("step1.fields.gender.options.female") },
  ];

  return (
    <form
      id={formId}
      onSubmit={handleSubmit((values) => onValid(values as Step1Data))}
      className="grid grid-cols-1 gap-4 md:grid-cols-2"
      noValidate
    >
      <Field
        label={t("step1.fields.name.label")}
        error={errors.name?.message}
        required
      >
        {(a) => (
          <Input
            {...a}
            {...register("name")}
            autoComplete="name"
            placeholder={t("step1.fields.name.placeholder")}
            hasError={!!errors.name}
          />
        )}
      </Field>

      <Field
        label={t("step1.fields.nationalId.label")}
        error={errors.nationalId?.message}
        required
      >
        {(a) => (
          <Input
            {...a}
            {...register("nationalId")}
            placeholder={t("step1.fields.nationalId.placeholder")}
            hasError={!!errors.nationalId}
          />
        )}
      </Field>

      <Field
        label={t("step1.fields.dateOfBirth.label")}
        error={errors.dateOfBirth?.message}
        required
      >
        {(a) => (
          <Input
            {...a}
            type="date"
            {...register("dateOfBirth")}
            autoComplete="bday"
            hasError={!!errors.dateOfBirth}
          />
        )}
      </Field>

      <Field
        label={t("step1.fields.gender.label")}
        error={errors.gender?.message}
        required
      >
        {(a) => (
          <Select
            {...a}
            {...register("gender")}
            options={genderOptions}
            placeholder="—"
            hasError={!!errors.gender}
          />
        )}
      </Field>

      <Field
        label={t("step1.fields.address.label")}
        error={errors.address?.message}
        required
        className="md:col-span-2"
      >
        {(a) => (
          <Input
            {...a}
            {...register("address")}
            autoComplete="street-address"
            placeholder={t("step1.fields.address.placeholder")}
            hasError={!!errors.address}
          />
        )}
      </Field>

      <Field
        label={t("step1.fields.city.label")}
        error={errors.city?.message}
        required
      >
        {(a) => (
          <Input
            {...a}
            {...register("city")}
            autoComplete="address-level2"
            placeholder={t("step1.fields.city.placeholder")}
            hasError={!!errors.city}
          />
        )}
      </Field>

      <Field
        label={t("step1.fields.state.label")}
        error={errors.state?.message}
        required
      >
        {(a) => (
          <Input
            {...a}
            {...register("state")}
            autoComplete="address-level1"
            placeholder={t("step1.fields.state.placeholder")}
            hasError={!!errors.state}
          />
        )}
      </Field>

      <Field
        label={t("step1.fields.country.label")}
        error={errors.country?.message}
        required
      >
        {(a) => (
          <Input
            {...a}
            {...register("country")}
            autoComplete="country-name"
            placeholder={t("step1.fields.country.placeholder")}
            hasError={!!errors.country}
          />
        )}
      </Field>

      <Field
        label={t("step1.fields.phone.label")}
        error={errors.phone?.message}
        required
      >
        {(a) => (
          <Input
            {...a}
            {...register("phone")}
            type="tel"
            autoComplete="tel"
            placeholder={t("step1.fields.phone.placeholder")}
            hasError={!!errors.phone}
          />
        )}
      </Field>

      <Field
        label={t("step1.fields.email.label")}
        error={errors.email?.message}
        required
      >
        {(a) => (
          <Input
            {...a}
            {...register("email")}
            type="email"
            autoComplete="email"
            placeholder={t("step1.fields.email.placeholder")}
            hasError={!!errors.email}
          />
        )}
      </Field>
    </form>
  );
}
