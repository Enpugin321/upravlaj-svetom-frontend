"use client";

import React, { useEffect, useState } from "react";
import { useDebounce } from "react-use";
import { cn } from "@/lib/utils";
import styles from "./ExistingImagesMultiPicker.module.scss";
import { useImages } from "@/components/features/admin/existing-images-picker/hooks/useImages";

type Props = {
  selectedIds: Set<string>;
  onToggle: (id: string) => void;
};

export function ExistingImagesMultiPicker(props: Props) {
  const { selectedIds, onToggle } = props;
  const [alt, setAlt] = useState("");
  const [debouncedAlt, setDebouncedAlt] = useState(alt);
  useDebounce(() => setDebouncedAlt(alt), 400, [alt]);

  const {
    data,
    isLoading,
    error,
    page,
    setPage,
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
      <input
        type="text"
        placeholder="Поиск по описанию..."
        value={alt}
        onChange={(e) => setAlt(e.target.value)}
        className="w-full rounded border px-3 py-2"
      />

      {isLoading ? (
        <div className="text-sm text-muted-foreground">Загрузка изображений…</div>
      ) : error ? (
        <div className="text-sm text-muted-foreground">{error.message}</div>
      ) : !data || data.length === 0 ? (
        <div className="text-sm text-muted-foreground">Нет доступных изображений</div>
      ) : (
        <div className={cn(styles.existingGrid)}>
          {data.map((img) => (
            <div key={img.id} className={cn(styles.existingCard)}>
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
                <div className="truncate text-sm">{img.alt || "Без описания"}</div>
                <div className="truncate text-xs text-muted-foreground">{img.id}</div>
              </div>
            </div>
          ))}
        </div>
      )}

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


