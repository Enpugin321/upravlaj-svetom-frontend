"use client";

import React, { useState, useEffect, useMemo } from "react";
import { cn } from "@/lib/utils";
import type { ImageType } from "@/components/shared/types/FileTypes";
import styles from "./ExistingImagesPicker.module.scss";
import { useQuery } from "@tanstack/react-query";
import { useImages } from "../hooks/useImages";
import { useDebounce } from "react-use";

type Props = {
  selectedIds: Set<string>;
  previewImageId: string | null;
  onToggle: (id: string) => void;
  onSelectPreview: (id: string) => void;
  previewGroupName: string;
};

export function ExistingImagesPicker(props: Props) {
  const {
    selectedIds,
    previewImageId,
    onToggle,
    onSelectPreview,
    previewGroupName,
  } = props;
  const [alt, setAlt] = useState("");
  const [debouncedAlt, setDebouncedAlt] = useState(alt);
  useDebounce(() => setDebouncedAlt(alt), 400, [alt]);

  const {
    data,
    isLoading,
    error,
    page,
    setPage,
    limit,
    lastPage,
    prefetchNextPage,
    prefetchPrevPage,
  } = useImages(debouncedAlt);

  useEffect(() => {
    if (data && data.length > 0) {
      prefetchNextPage();
      prefetchPrevPage();
    }
  }, [page, data]);

  return (
    <div className="space-y-4">
      {/* Поиск */}
      <input
        type="text"
        placeholder="Поиск по описанию..."
        value={alt}
        onChange={(e) => setAlt(e.target.value)}
        className="w-full rounded border px-3 py-2"
      />

      {/* Контент: состояние загрузки/ошибки/список/пусто */}
      {isLoading ? (
        <div className="text-sm text-muted-foreground">
          Загрузка изображений…
        </div>
      ) : error ? (
        <div className="text-sm text-muted-foreground">{error.message}</div>
      ) : !data || data.length === 0 ? (
        <div className="text-sm text-muted-foreground">
          Нет доступных изображений
        </div>
      ) : (
        <div className={cn(styles.existingGrid)}>
          {data.map((img) => (
            <div key={img.id} className={cn(styles.existingCard)}>
              <input
                aria-label="Превью"
                type="radio"
                name={previewGroupName}
                className="h-4 w-4"
                checked={previewImageId === img.id}
                onChange={() => onSelectPreview(img.id)}
              />
              <input
                type="checkbox"
                className="h-4 w-4"
                checked={selectedIds.has(img.id)}
                onChange={() => onToggle(img.id)}
              />
              <img
                src={img.url}
                alt={img.alt}
                className="h-16 w-16 rounded object-cover"
              />
              <div className="min-w-0">
                <div className="truncate text-sm">
                  {img.alt || "Без описания"}
                </div>
                <div className="truncate text-xs text-muted-foreground">
                  {img.id}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Пагинация */}
      <div className="flex items-center justify-center gap-2">
        <button
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          disabled={page === 1}
          className="rounded border px-4 py-2 disabled:opacity-50"
        >
          Назад
        </button>
        <span className="text-sm">
          Страница {page} из {lastPage}
        </span>
        <button
          onClick={() => setPage((p) => p + 1)}
          disabled={page === lastPage}
          className="rounded border px-4 py-2 disabled:opacity-50"
        >
          Вперёд
        </button>
      </div>
    </div>
  );
}
