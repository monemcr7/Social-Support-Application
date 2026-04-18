"use client";

import { useId, type ReactNode } from "react";

import { cn } from "@/utils/cn";

interface FieldProps {
  label: string;
  error?: string;
  hint?: string;
  required?: boolean;
  /** (slot) spread id + aria-* onto the actual input */
  children: (props: {
    id: string;
    "aria-invalid": boolean | undefined;
    "aria-describedby": string | undefined;
  }) => ReactNode;
  className?: string;
}

// Label + errors + render-prop so RHF keeps owning the input node.
export function Field({
  label,
  error,
  hint,
  required,
  children,
  className,
}: FieldProps) {
  const reactId = useId();
  const fieldId = `f-${reactId}`;
  const errorId = error ? `${fieldId}-err` : undefined;
  const hintId = hint ? `${fieldId}-hint` : undefined;
  const describedBy = [errorId, hintId].filter(Boolean).join(" ") || undefined;

  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label
        htmlFor={fieldId}
        className="text-sm font-medium text-slate-800"
      >
        {label}
        {required ? (
          <span className="ms-1 text-red-600" aria-hidden>
            *
          </span>
        ) : null}
      </label>

      {children({
        id: fieldId,
        "aria-invalid": error ? true : undefined,
        "aria-describedby": describedBy,
      })}

      {hint && !error ? (
        <p id={hintId} className="text-xs text-slate-500">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={errorId} className="text-xs font-medium text-red-600" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
