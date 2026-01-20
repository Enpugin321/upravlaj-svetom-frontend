"use client";

import * as React from "react";
import type { NumberStep, QuestionRendererProps } from "../../types";
import { Input } from "@/components/shared/ui";

export function NumberInputQuestion({
  step,
  value,
  onChange,
}: QuestionRendererProps<NumberStep>) {
  const num =
    typeof value === "number" && !Number.isNaN(value) ? value : undefined;

  return (
    <div className="space-y-2 max-w-xs">
      <Input
        type="number"
        placeholder={step.placeholder}
        value={num ?? ""}
        min={step.min}
        max={step.max}
        onChange={(e) => {
          const raw = e.target.value;
          if (raw === "") {
            onChange(undefined);
            return;
          }
          const n = Number(raw);
          onChange(Number.isNaN(n) ? undefined : n);
        }}
      />
      {step.suffix ? (
        <div className="text-muted-foreground text-sm">
          Единицы: {step.suffix}
        </div>
      ) : null}
    </div>
  );
}
