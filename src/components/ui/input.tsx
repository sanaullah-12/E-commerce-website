"use client";

import { forwardRef } from "react";
import { InputHTMLAttributes } from "react";
import { cn } from "@/utils/cn";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, id, ...props }, ref) => {
    return (
      <div className="w-full space-y-1.5">
        {label ? (
          <label
            htmlFor={id}
            className="text-sm font-medium text-[var(--color-text-muted)]"
          >
            {label}
          </label>
        ) : null}
        <input
          id={id}
          ref={ref}
          className={cn(
            "h-11 w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] px-3 text-sm text-[var(--color-text)] placeholder:text-[var(--color-text-muted)]/70 shadow-inner-soft transition focus:border-[var(--color-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/25",
            error && "border-rose-400 focus:border-rose-500 focus:ring-rose-500/20",
            className
          )}
          {...props}
        />
        {error ? <p className="text-xs text-rose-500">{error}</p> : null}
      </div>
    );
  }
);

Input.displayName = "Input";
