export const STORAGE_KEY = "social-support-form-v1";

export const AI_REQUEST_TIMEOUT_MS = 20_000;

export const TOTAL_STEPS = 3;

export const SUPPORTED_LOCALES = ["en", "ar"] as const;
export type Locale = (typeof SUPPORTED_LOCALES)[number];

export const RTL_LOCALES: readonly Locale[] = ["ar"];

export const DEFAULT_LOCALE: Locale = "en";
