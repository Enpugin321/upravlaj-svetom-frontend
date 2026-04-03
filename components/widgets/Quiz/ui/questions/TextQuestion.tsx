"use client";

import * as React from "react";
import type { QuestionRendererProps, TextStep } from "../../types";
import { Textarea } from "@/components/shared/ui";

export function TextQuestion({
  step,
  value,
  onChange,
}: QuestionRendererProps<TextStep>) {
  const v = typeof value === "string" ? value : "";
  return (
    <div className="space-y-3 max-w-2xl">
      <Textarea
        placeholder={step.placeholder}
        value={v}
        onChange={(e) => onChange(e.target.value)}
        rows={4}
        maxLength={typeof step.maxLength === "number" ? step.maxLength : undefined}
        className="focus-visible:border-bronze focus-visible:ring-bronze/30 min-h-[120px] resize-none"
      />
      {typeof step.maxLength === "number" ? (
        <div className="flex justify-end">
          <span className="text-xs text-muted-foreground tabular-nums">
            {v.length}
            <span className="text-[#C4C4C4]"> / </span>
            {step.maxLength}
          </span>
        </div>
      ) : null}
    </div>
  );
}
