"use client";

import { forwardRef, useId, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type FormFieldProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
};

export const FormField = forwardRef<HTMLInputElement, FormFieldProps>(
  function FormField({ label, error, className, id, ...props }, ref) {
    const generatedId = useId();
    const fieldId = id ?? generatedId;
    const [focused, setFocused] = useState(false);

    return (
      <div className="flex flex-col gap-2">
        <label
          htmlFor={fieldId}
          className="font-sans text-xs font-semibold uppercase tracking-[0.15em] text-cream/60"
        >
          {label}
        </label>
        <div className="relative">
          <input
            ref={ref}
            id={fieldId}
            onFocus={(e) => {
              setFocused(true);
              props.onFocus?.(e);
            }}
            onBlur={(e) => {
              setFocused(false);
              props.onBlur?.(e);
            }}
            className={cn(
              "w-full border-0 border-b border-cream/25 bg-transparent py-2.5 font-sans text-cream placeholder:text-cream/30 focus:outline-none",
              className
            )}
            {...props}
          />
          <motion.span
            className="absolute bottom-0 left-0 h-px bg-gold"
            initial={{ width: "0%" }}
            animate={{ width: focused ? "100%" : "0%" }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
        {error && (
          <span role="alert" className="font-sans text-xs text-red-300">
            {error}
          </span>
        )}
      </div>
    );
  }
);
