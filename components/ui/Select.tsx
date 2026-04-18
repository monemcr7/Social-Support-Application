"use client";

import { forwardRef, type SelectHTMLAttributes } from "react";

import { cn } from "@/utils/cn";

export interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  hasError?: boolean;
  options: SelectOption[];
  placeholder?: string;
}

const baseSelect =
  "w-full rounded-lg border bg-white px-3 h-11 text-sm text-slate-900 focus:outline-none focus:ring-2 transition-colors disabled:bg-slate-50 disabled:text-slate-500";

export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { className, hasError, options, placeholder, ...rest },
  ref,
) {
  return (
    <select
      ref={ref}
      className={cn(
        baseSelect,
        hasError
          ? "border-red-400 focus:ring-red-400"
          : "border-slate-300 focus:ring-indigo-500 focus:border-indigo-500",
        className,
      )}
      {...rest}
    >
      {placeholder ? (
        <option value="" disabled>
          {placeholder}
        </option>
      ) : null}
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  );
});
