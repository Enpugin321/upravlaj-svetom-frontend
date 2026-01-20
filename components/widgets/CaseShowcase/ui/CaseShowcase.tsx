"use client";
import { getCases } from "@/lib/api/case";
import { useInfiniteQuery, type InfiniteData } from "@tanstack/react-query";
import React, { useEffect, useState } from "react";
import {
  FullCaseType,
  CaseTypeFilter,
} from "@/components/shared/types/CaseTypes";
import { ShowcaseItem } from "@/components/entities";
import { Container } from "@/components/shared/ui";
import { cn, priceToText } from "@/lib/utils";
import Image from "next/image";
import { CaseShowcaseSkeleton } from "./CaseShowcaseSkeleton";

interface Props {
  className?: string;
  caseCount: {
    all: number;
    apartment: number;
    house: number;
    commerce: number;
  };
  initialData: FullCaseType[];
}

export const CaseShowcase: React.FC<Props> = ({
  className,
  caseCount,
  initialData,
}) => {
  const [selectedType, setSelectedType] = useState<
    CaseTypeFilter | undefined
  >();
  const [pagesVisible, setPagesVisible] = useState(1);
  const itemsPerPage = 4;
  const totalForSelected =
    selectedType === "APARTMENT"
      ? caseCount.apartment
      : selectedType === "HOUSE"
      ? caseCount.house
      : selectedType === "COMMERCE"
      ? caseCount.commerce
      : caseCount.all;

  useEffect(() => {
    setPagesVisible(1);
  }, [selectedType]);

  const {
    data: infiniteData,
    error,
    isLoading,
    isFetching,
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
  } = useInfiniteQuery<
    FullCaseType[],
    Error,
    FullCaseType[],
    [string, CaseTypeFilter | undefined],
    number
  >({
    queryKey: ["cases-infinite", selectedType],
    initialPageParam: 1,
    queryFn: ({ pageParam }) =>
      getCases(pageParam, itemsPerPage, ["previewImage"], selectedType),
    getNextPageParam: (_lastPage, pages) => {
      const loaded = pages.flat().length;
      return loaded < totalForSelected ? pages.length + 1 : undefined;
    },
    initialData:
      selectedType === undefined
        ? { pages: [initialData], pageParams: [1] }
        : undefined,
  });
  const pages = ((
    infiniteData as unknown as InfiniteData<FullCaseType[]> | undefined
  )?.pages ?? []) as FullCaseType[][];
  const items = pages.slice(0, Math.min(pagesVisible, pages.length)).flat();
  const canLoadMore = items.length < totalForSelected;

  if (isLoading) {
    return <CaseShowcaseSkeleton caseCount={caseCount} count={4} />;
  }

  if (error) {
    return <div>Error: {error.message}</div>;
  }

  if (!infiniteData && !isLoading) {
    return <div>No data</div>;
  }
  return (
    <Container className="flex flex-col gap-5 items-center justify-center">
      <div
        className="w-full flex font-unbounded overflow-x-auto md:overflow-x-hidden md:justify-center text-base md:text-2xl gap-10 touch-pan-x whitespace-nowrap"
        aria-busy={isFetching}
      >
        <button
          onClick={() => {
            setSelectedType(undefined);
          }}
          className={cn(
            "shrink-0 whitespace-nowrap",
            selectedType === undefined
              ? "text-graphite underline"
              : "text-[#C4C4C4]"
          )}
          disabled={isFetching}
        >
          Все ({caseCount.all})
        </button>
        <button
          onClick={() => {
            setSelectedType("APARTMENT");
          }}
          className={cn(
            "shrink-0 whitespace-nowrap",
            selectedType === "APARTMENT"
              ? "text-graphite underline"
              : "text-[#C4C4C4]"
          )}
          disabled={isFetching}
        >
          Квартиры ({caseCount.apartment})
        </button>
        <button
          onClick={() => {
            setSelectedType("HOUSE");
          }}
          className={cn(
            "shrink-0 whitespace-nowrap",
            selectedType === "HOUSE"
              ? "text-graphite underline"
              : "text-[#C4C4C4]"
          )}
          disabled={isFetching}
        >
          Дома ({caseCount.house})
        </button>
        <button
          onClick={() => {
            setSelectedType("COMMERCE");
          }}
          className={cn(
            "shrink-0 whitespace-nowrap",
            selectedType === "COMMERCE"
              ? "text-graphite underline"
              : "text-[#C4C4C4]"
          )}
          disabled={isFetching}
        >
          Коммерция ({caseCount.commerce})
        </button>
      </div>
      <div
        className={cn(
          className,
          "grid grid-cols-1 sm:grid-cols-2 gap-[10px] relative"
        )}
        aria-busy={isFetching}
      >
        {items.map((c: FullCaseType) => (
          <ShowcaseItem
            key={c.id}
            imageSrc={c.previewImage?.url ?? ""}
            alt={c.title ?? ""}
            date={c.date}
            price={priceToText(c.price)}
            title={c.title}
            id={c.id}
          />
        ))}
      </div>
      <nav
        className="flex items-center gap-4 mt-4"
        aria-label="Показать ещё"
        aria-busy={isFetchingNextPage || isFetching}
      >
        {canLoadMore && (
          <button
            onClick={async () => {
              await fetchNextPage();
              setPagesVisible((prev) => prev + 1);
            }}
            disabled={!canLoadMore || isFetchingNextPage}
            className={cn(
              "px-3 py-1 flex flex-col items-center gap-2",
              (!canLoadMore || isFetchingNextPage) &&
                "opacity-50 cursor-not-allowed"
            )}
          >
            <p className="text-graphite font-extralight font-unbounded text-xl underline">
              Показать ещё
            </p>
            <Image src="/icons/shortArrow.svg" alt="" width={20} height={20} />
          </button>
        )}
        {pagesVisible > 1 && (
          <button
            onClick={() => setPagesVisible(1)}
            disabled={isFetchingNextPage}
            className={cn(
              "px-3 py-1 flex flex-col items-center gap-2",
              isFetchingNextPage && "opacity-50 cursor-not-allowed"
            )}
          >
            <p className="text-graphite font-extralight font-unbounded text-xl underline">
              Скрыть
            </p>
            <Image
              src="/icons/shortArrow.svg"
              alt=""
              width={20}
              height={20}
              className="rotate-180"
            />
          </button>
        )}
      </nav>
    </Container>
  );
};
