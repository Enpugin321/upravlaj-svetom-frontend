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
      {step.suffix ? (
        <div className="relative flex items-center">
          <Input
            type="number"
            placeholder={step.placeholder}
            value={num ?? ""}
            min={step.min}
            max={step.max}
            className="pr-14"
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
          <div className="absolute right-3 pointer-events-none">
            <span className="text-xs font-medium font-sans text-graphite/60 bg-[#C4C4C4]/20 px-2 py-0.5 rounded-[4px]">
              {step.suffix}
            </span>
          </div>
        </div>
      ) : (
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
      )}
    </div>
  );
}
