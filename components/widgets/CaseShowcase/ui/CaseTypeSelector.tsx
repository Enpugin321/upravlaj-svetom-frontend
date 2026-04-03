// CaseTypeSelector.tsx
import { CaseTypeFilter } from "@/components/shared/types/CaseTypes";
import { cn } from "@/lib/utils";
import { memo } from "react";

interface CaseTypeSelectorProps {
  selectedType: CaseTypeFilter | undefined;
  onSelectType: (type: CaseTypeFilter | undefined) => void;
  caseCount: {
    all: number;
    apartment: number;
    house: number;
    commerce: number;
  };
  isFetching: boolean;
  setPagesVisible: React.Dispatch<React.SetStateAction<number>>;
}

const CaseTypeSelector: React.FC<CaseTypeSelectorProps> = ({
  selectedType,
  onSelectType,
  caseCount,
  isFetching,
  setPagesVisible,
}) => {
  const handleSelectType = (type: CaseTypeFilter | undefined) => {
    setPagesVisible(1);
    onSelectType(type);
  };

  return (
    <div className="w-full flex font-unbounded overflow-x-auto md:overflow-x-hidden md:justify-center text-base md:text-2xl gap-10 touch-pan-x whitespace-nowrap">
      <button
        onClick={() => handleSelectType(undefined)}
        className={cn(
          "shrink-0 whitespace-nowrap",
          selectedType === undefined
            ? "text-graphite underline"
            : "text-[#C4C4C4]",
        )}
        disabled={isFetching}
      >
        Все ({caseCount.all})
      </button>
      <button
        onClick={() => handleSelectType("APARTMENT")}
        className={cn(
          "shrink-0 whitespace-nowrap",
          selectedType === "APARTMENT"
            ? "text-graphite underline"
            : "text-[#C4C4C4]",
        )}
        disabled={isFetching}
      >
        Квартиры ({caseCount.apartment})
      </button>
      <button
        onClick={() => handleSelectType("HOUSE")}
        className={cn(
          "shrink-0 whitespace-nowrap",
          selectedType === "HOUSE"
            ? "text-graphite underline"
            : "text-[#C4C4C4]",
        )}
        disabled={isFetching}
      >
        Дома ({caseCount.house})
      </button>
      <button
        onClick={() => handleSelectType("COMMERCE")}
        className={cn(
          "shrink-0 whitespace-nowrap",
          selectedType === "COMMERCE"
            ? "text-graphite underline"
            : "text-[#C4C4C4]",
        )}
        disabled={isFetching}
      >
        Коммерция ({caseCount.commerce})
      </button>
    </div>
  );
};

export default memo(CaseTypeSelector);
