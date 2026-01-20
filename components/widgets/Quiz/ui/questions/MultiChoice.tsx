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
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
        {step.options.map((opt) => {
          const isActive = selected.includes(opt.id);
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => toggle(opt.id)}
              className={cn(
                "text-left border rounded-lg p-4 hover:shadow-sm transition-all",
                isActive && "border-primary ring-2 ring-ring/50"
              )}
            >
              <div className="flex items-center gap-3">
                {opt.iconUrl ? (
                  <img src={opt.iconUrl} alt="" className="size-6" />
                ) : opt.imageUrl ? (
                  <img
                    src={opt.imageUrl}
                    alt=""
                    className="h-10 w-10 object-cover rounded-md"
                  />
                ) : null}
                <div>
                  <div className="font-medium">{opt.label}</div>
                  {opt.description ? (
                    <div className="text-muted-foreground text-sm">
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
