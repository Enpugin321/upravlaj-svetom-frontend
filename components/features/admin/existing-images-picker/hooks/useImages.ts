"use client";
import React, { useState, useEffect, useMemo } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { getImages, countImages } from "@/lib/api/image";
import { ImageType } from "@/components/shared/types/FileTypes";

export function useImages(alt: string) {
  const queryClient = useQueryClient();
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(8);

  const { data, isLoading, error } = useQuery({
    queryKey: ["images", page, limit, alt],
    queryFn: () => getImages({ page, limit, alt }),
    staleTime: 5 * 60 * 1000, // 5 минут - данные считаются свежими
    gcTime: 10 * 60 * 1000, // 10 минут - данные хранятся в кеше
  });

  // Общее количество изображений под фильтр alt
  const {
    data: totalCount = 0,
    isLoading: isCountLoading,
    error: countError,
  } = useQuery({
    queryKey: ["images-count", alt],
    queryFn: () => countImages({ alt }),
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  });

  const lastPage = useMemo(
    () => Math.max(1, Math.ceil(totalCount / limit)),
    [totalCount, limit]
  );

  // Сбросить страницу при изменении фильтра
  useEffect(() => {
    setPage(1);
  }, [alt]);

  // Клэмп страницы при изменении lastPage
  useEffect(() => {
    if (page > lastPage) {
      setPage(lastPage);
    }
  }, [lastPage, page]);

  // Предзагрузка следующей страницы
  const prefetchNextPage = () => {
    if (page < lastPage) {
      queryClient.prefetchQuery({
        queryKey: ["images", page + 1, limit, alt],
        queryFn: () => getImages({ page: page + 1, limit, alt }),
        staleTime: 5 * 60 * 1000,
      });
    }
  };

  // Предзагрузка предыдущей страницы
  const prefetchPrevPage = () => {
    if (page > 1) {
      queryClient.prefetchQuery({
        queryKey: ["images", page - 1, limit, alt],
        queryFn: () => getImages({ page: page - 1, limit, alt }),
        staleTime: 5 * 60 * 1000,
      });
    }
  };

  return {
    data,
    isLoading: isLoading || isCountLoading,
    error: error || countError,
    page,
    setPage,
    limit,
    setLimit,
    prefetchNextPage,
    prefetchPrevPage,
    lastPage,
  };
}
