import React from "react";
import { cn } from "@/lib/utils";
import { Container } from "@/components/shared/ui";

interface Props {
  className?: string;
  count?: number;
  caseCount: {
    all: number;
    apartment: number;
    house: number;
    commerce: number;
  };
}

export const CaseShowcaseSkeleton: React.FC<Props> = ({
  className,
  count = 4,
  caseCount,
}) => {
  const items = Array.from({ length: count });
  return (
    <Container className="flex flex-col gap-5 items-center justify-center">
      <div className="flex font-unbounded text-2xl gap-10">
        <button>Все ({caseCount.all})</button>
        <button>Квартиры ({caseCount.apartment})</button>
        <button>Дома ({caseCount.house})</button>
        <button>Коммерция ({caseCount.commerce})</button>
      </div>
      <div
        className={cn(
          "grid sm:grid-cols-2 grid-cols-1 gap-[10px] w-full",
          className
        )}
      >
        {items.map((_, idx) => (
          <div key={"skeleton-" + idx} className={cn("animate-pulse")}>
            <div className={cn("bg-gray-200 w-full aspect-square")} />
          </div>
        ))}
      </div>
    </Container>
  );
};
