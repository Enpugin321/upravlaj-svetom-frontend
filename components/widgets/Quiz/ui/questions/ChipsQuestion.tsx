"use client";

import * as React from "react";
import type { ChipsStep, QuestionRendererProps } from "../../types";
import { Badge } from "@/components/shared/ui";
import { cn } from "@/lib/utils";

export function ChipsQuestion({
  step,
  value,
  onChange,
}: QuestionRendererProps<ChipsStep>) {
  const selected = Array.isArray(value) ? (value as string[]) : [];

  function toggle(id: string) {
    const exists = selected.includes(id);
    if (exists) {
      onChange(selected.filter((x) => x !== id));
    } else {
      const next = [...selected, id];
      if (typeof step.maxSelections === "number") {
        onChange(next.slice(0, step.maxSelections));
      } else {
        onChange(next);
      }
    }
  }

  return (
    <div className="flex flex-wrap gap-2">
      {step.options.map((opt) => {
        const isActive = selected.includes(opt.id);
        return (
          <button
            key={opt.id}
            type="button"
            onClick={() => toggle(opt.id)}
            className="focus:outline-none"
          >
            <Badge
              variant={isActive ? "default" : "outline"}
              className={cn(
                isActive ? "" : "hover:bg-accent hover:text-accent-foreground"
              )}
            >
              {opt.label}
            </Badge>
          </button>
        );
      })}
    </div>
  );
}
