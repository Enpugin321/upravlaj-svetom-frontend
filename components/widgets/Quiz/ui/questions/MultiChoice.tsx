"use client";

import * as React from "react";
import type { MultiStep, QuestionRendererProps } from "../../types";
import { cn } from "@/lib/utils";

export function MultiChoice({
  step,
  value,
  onChange,
}: QuestionRendererProps<MultiStep>) {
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
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {step.options.map((opt) => {
          const isActive = selected.includes(opt.id);
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => toggle(opt.id)}
              className={cn(
                "text-left border border-[#C4C4C4] rounded-[6px] p-4 transition-all duration-200 hover:border-graphite/30 hover:shadow-md",
                isActive
                  ? "border-bronze ring-2 ring-bronze/30 bg-bronze/5"
                  : "bg-white"
              )}
            >
              <div className="flex items-start gap-3">
                {opt.iconUrl ? (
                  <img src={opt.iconUrl} alt="" className="size-5 mt-0.5 shrink-0" />
                ) : opt.imageUrl ? (
                  <img
                    src={opt.imageUrl}
                    alt=""
                    className="h-10 w-10 object-cover rounded-[6px] shrink-0"
                  />
                ) : null}
                <div className="min-w-0">
                  <div className="font-unbounded font-extralight text-base text-graphite leading-snug">
                    {opt.label}
                  </div>
                  {opt.description ? (
                    <div className="text-muted-foreground text-sm font-sans mt-1 leading-snug">
                      {opt.description}
                    </div>
                  ) : null}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
