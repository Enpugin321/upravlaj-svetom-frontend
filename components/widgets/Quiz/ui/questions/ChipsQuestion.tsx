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
            className="focus-visible:outline-none"
          >
            <Badge
              variant="outline"
              className={cn(
                "px-4 py-1.5 text-sm font-sans font-medium rounded-[6px] cursor-pointer transition-all duration-200 select-none",
                isActive
                  ? "bg-bronze/10 border-bronze/30 text-bronze hover:bg-bronze/15"
                  : "border-[#C4C4C4] text-graphite/70 hover:border-graphite/40 hover:text-graphite hover:bg-graphite/5"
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
