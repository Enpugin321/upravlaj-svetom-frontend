"use client";

import * as React from "react";
import type { QuestionRendererProps, TextStep } from "../../types";

export function TextQuestion({
  step,
  value,
  onChange,
}: QuestionRendererProps<TextStep>) {
  const v = typeof value === "string" ? value : "";
  return (
    <div className="space-y-2 max-w-2xl">
      <textarea
        placeholder={step.placeholder}
        value={v}
        onChange={(e) => onChange(e.target.value)}
        rows={4}
        className="file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input w-full min-w-0 rounded-md border bg-transparent p-3 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive"
      />
      {typeof step.maxLength === "number" ? (
        <div className="text-muted-foreground text-xs">
          Максимум {step.maxLength} символов
        </div>
      ) : null}
    </div>
  );
}
