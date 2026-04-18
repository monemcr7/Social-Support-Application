"use client";

import { forwardRef, type TextareaHTMLAttributes } from "react";

import { cn } from "@/utils/cn";

interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  hasError?: boolean;
}

const base =
  "w-full rounded-lg border bg-white px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-colors disabled:bg-slate-50 disabled:text-slate-500 resize-y min-h-[120px]";

export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(
  function TextArea({ className, hasError, rows = 5, ...rest }, ref) {
    return (
      <textarea
        ref={ref}
        rows={rows}
        className={cn(
          base,
          hasError
            ? "border-red-400 focus:ring-red-400"
            : "border-slate-300 focus:ring-indigo-500 focus:border-indigo-500",
          className,
        )}
        {...rest}
      />
    );
  },
);
