"use client";

import * as React from "react";
import type { QuestionRendererProps, SliderStep } from "../../types";
import { MyRangeSlider } from "@/components/shared/ui/my-range-slider";

function toSliderArray(step: SliderStep, value: unknown): number[] {
  if (step.range) {
    if (
      Array.isArray(value) &&
      typeof value[0] === "number" &&
      typeof value[1] === "number"
    ) {
      return [value[0], value[1]] as number[];
    }
    const a =
      typeof step.defaultValue === "object" && Array.isArray(step.defaultValue)
        ? step.defaultValue[0]
        : step.min;
    const b =
      typeof step.defaultValue === "object" && Array.isArray(step.defaultValue)
        ? step.defaultValue[1]
        : step.max;
    return [a, b];
  }
  const v =
    typeof value === "number"
      ? value
      : typeof step.defaultValue === "number"
        ? step.defaultValue
        : step.min;
  return [v];
}

export function SliderQuestion({
  step,
  value,
  onChange,
}: QuestionRendererProps<SliderStep>) {
  const [vals, setVals] = React.useState<number[]>(() =>
    toSliderArray(step, value),
  );

  React.useEffect(() => {
    setVals(toSliderArray(step, value));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step.id]);

  function handleSingleChange(v: number) {
    setVals([v]);
    onChange(v);
  }

  function handleRangeChange(index: 0 | 1) {
    return (v: number) => {
      setVals((prev) => {
        const next = [prev[0], prev[1]] as [number, number];
        next[index] = v;
        onChange([next[0], next[1]]);
        return next;
      });
    };
  }

  const display = React.useMemo(() => {
    if (typeof step.formatValue === "function") {
      return step.formatValue(
        step.range ? ([vals[0], vals[1]] as [number, number]) : vals[0],
      );
    }
    return step.range ? `${vals[0]} - ${vals[1]}` : `${vals[0]}`;
  }, [vals, step]);

  return (
    <div className="space-y-6 max-w-2/3">
      <div className="flex items-baseline gap-2">
        <span className="text-3xl font-unbounded font-extralight text-bronze tabular-nums">
          {display}
        </span>
      </div>
      <div className="space-y-2">
        {step.range ? (
          <div className="space-y-2">
            <MyRangeSlider
              min={step.min}
              max={step.max}
              setOutsideValue={
                handleRangeChange(0) as React.Dispatch<
                  React.SetStateAction<number>
                >
              }
            />
            <MyRangeSlider
              min={step.min}
              max={step.max}
              setOutsideValue={
                handleRangeChange(1) as React.Dispatch<
                  React.SetStateAction<number>
                >
              }
            />
          </div>
        ) : (
          <MyRangeSlider
            min={step.min}
            max={step.max}
            setOutsideValue={
              handleSingleChange as React.Dispatch<React.SetStateAction<number>>
            }
            rangeColor="#be8c55"
          />
        )}
        <div className="flex justify-between">
          <span className="text-xs text-muted-foreground tabular-nums">
            {step.min}
          </span>
          <span className="text-xs text-muted-foreground tabular-nums">
            {step.max}
          </span>
        </div>
      </div>
    </div>
  );
}
