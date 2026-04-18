"use client";

import { forwardRef, type InputHTMLAttributes } from "react";

import { cn } from "@/utils/cn";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  hasError?: boolean;
}

const baseInput =
  "w-full rounded-lg border bg-white px-3 h-11 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-offset-0 transition-colors disabled:bg-slate-50 disabled:text-slate-500";

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { className, hasError, ...rest },
  ref,
) {
  return (
    <input
      ref={ref}
      className={cn(
        baseInput,
        hasError
          ? "border-red-400 focus:ring-red-400"
          : "border-slate-300 focus:ring-indigo-500 focus:border-indigo-500",
        className,
      )}
      {...rest}
    />
  );
});
