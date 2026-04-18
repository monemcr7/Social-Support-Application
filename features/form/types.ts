// Shared TS types for store + submit; zod lives in schemas.ts only.

export type Gender = "male" | "female" | "other";

export type MaritalStatus = "single" | "married" | "divorced" | "widowed";

export type EmploymentStatus =
  | "employed"
  | "self_employed"
  | "unemployed"
  | "student"
  | "retired";

export type HousingStatus = "owned" | "rented" | "family" | "homeless";

export type Step3Field =
  | "financialSituation"
  | "employmentCircumstances"
  | "reasonForApplying";

export interface Step1Data {
  name: string;
  nationalId: string;
  dateOfBirth: string; // ISO yyyy-mm-dd, kept as string for form compatibility
  gender: Gender | "";
  address: string;
  city: string;
  state: string;
  country: string;
  phone: string;
  email: string;
}

export interface Step2Data {
  maritalStatus: MaritalStatus | "";
  dependents: number | "";
  employmentStatus: EmploymentStatus | "";
  monthlyIncome: number | "";
  housingStatus: HousingStatus | "";
}

export interface Step3Data {
  financialSituation: string;
  employmentCircumstances: string;
  reasonForApplying: string;
}

export interface ApplicationData {
  step1: Step1Data;
  step2: Step2Data;
  step3: Step3Data;
}

export type StepIndex = 0 | 1 | 2;

export const STEP_1_DEFAULTS: Step1Data = {
  name: "",
  nationalId: "",
  dateOfBirth: "",
  gender: "",
  address: "",
  city: "",
  state: "",
  country: "",
  phone: "",
  email: "",
};

export const STEP_2_DEFAULTS: Step2Data = {
  maritalStatus: "",
  dependents: "",
  employmentStatus: "",
  monthlyIncome: "",
  housingStatus: "",
};

export const STEP_3_DEFAULTS: Step3Data = {
  financialSituation: "",
  employmentCircumstances: "",
  reasonForApplying: "",
};

export const APPLICATION_DEFAULTS: ApplicationData = {
  step1: STEP_1_DEFAULTS,
  step2: STEP_2_DEFAULTS,
  step3: STEP_3_DEFAULTS,
};
