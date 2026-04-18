import { z } from "zod";

import type { TFunction } from "i18next";

// buildStepNSchema(t) — inject i18n strings into zod errors (zod v4 `error` API).

const requiredString = (t: TFunction, min = 2, max = 200) =>
  z
    .string({ error: t("validation.required") })
    .trim()
    .min(1, { message: t("validation.required") })
    .min(min, { message: t("validation.minLength", { count: min }) })
    .max(max, { message: t("validation.maxLength", { count: max }) });

export const buildStep1Schema = (t: TFunction) =>
  z.object({
    name: requiredString(t, 2, 80),
    nationalId: z
      .string({ error: t("validation.required") })
      .trim()
      .min(4, { message: t("validation.nationalId") })
      .max(32, { message: t("validation.nationalId") })
      .regex(/^[A-Za-z0-9-]+$/, { message: t("validation.nationalId") }),
    dateOfBirth: z
      .string({ error: t("validation.required") })
      .min(1, { message: t("validation.required") })
      .refine(
        (value) => {
          const date = new Date(value);
          if (Number.isNaN(date.getTime())) return false;
          return date.getTime() < Date.now();
        },
        { message: t("validation.pastDate") },
      ),
    gender: z.enum(["male", "female", "other"], {
      error: t("validation.required"),
    }),
    address: requiredString(t, 4, 200),
    city: requiredString(t, 2, 80),
    state: requiredString(t, 2, 80),
    country: requiredString(t, 2, 80),
    phone: z
      .string({ error: t("validation.required") })
      .trim()
      .min(6, { message: t("validation.phone") })
      .max(20, { message: t("validation.phone") })
      .regex(/^\+?[0-9\s-]+$/, { message: t("validation.phone") }),
    email: z
      .string({ error: t("validation.required") })
      .trim()
      .min(1, { message: t("validation.required") })
      .email({ message: t("validation.email") }),
  });

export const buildStep2Schema = (t: TFunction) =>
  z.object({
    maritalStatus: z.enum(["single", "married", "divorced", "widowed"], {
      error: t("validation.required"),
    }),
    dependents: z.coerce
      .number({ error: t("validation.number") })
      .int({ message: t("validation.number") })
      .min(0, { message: t("validation.nonNegative") })
      .max(30, { message: t("validation.number") }),
    employmentStatus: z.enum(
      ["employed", "self_employed", "unemployed", "student", "retired"],
      { error: t("validation.required") },
    ),
    monthlyIncome: z.coerce
      .number({ error: t("validation.number") })
      .min(0, { message: t("validation.nonNegative") })
      .max(10_000_000, { message: t("validation.number") }),
    housingStatus: z.enum(["owned", "rented", "family", "homeless"], {
      error: t("validation.required"),
    }),
  });

export const buildStep3Schema = (t: TFunction) =>
  z.object({
    financialSituation: requiredString(t, 20, 2000),
    employmentCircumstances: requiredString(t, 20, 2000),
    reasonForApplying: requiredString(t, 20, 2000),
  });

export type Step1Schema = z.infer<ReturnType<typeof buildStep1Schema>>;
export type Step2Schema = z.infer<ReturnType<typeof buildStep2Schema>>;
export type Step3Schema = z.infer<ReturnType<typeof buildStep3Schema>>;
