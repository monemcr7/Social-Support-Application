"use client";

import type { ApplicationData } from "@/features/form/types";

export interface SubmitResult {
  success: true;
  referenceId: string;
}

// Fake POST — swap for real API later. Returns a ref id after a short delay.
export async function submitApplication(data: ApplicationData): Promise<SubmitResult> {
  await new Promise((resolve) => setTimeout(resolve, 900));

  const refId = `SSA-${new Date().getFullYear()}-${Math.random()
    .toString(36)
    .slice(2, 8)
    .toUpperCase()}`;

  if (process.env.NODE_ENV !== "production") {
    console.info("[submitApplication] payload", data, "→ ref", refId); // dev only
  }

  return { success: true, referenceId: refId };
}
