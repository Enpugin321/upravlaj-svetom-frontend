"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { createCase } from "@/lib/api/case";
import type {
  CaseTypeFilter,
  CreateCaseRequest,
} from "@/components/shared/types/CaseTypes";
import type { NewImageInput } from "@/components/shared/types/FileTypes";

import { MainInfoSection } from "./sections/MainInfoSection";
import { ExistingImagesSection } from "./sections/ExistingImagesSection";
import { NewImagesSection } from "./sections/NewImagesSection";
import { TagsSection } from "./sections/TagsSection";
import {
  RoomsSection,
  type RoomFormValue,
  roomFormToCreateRoomRequest,
} from "./sections/RoomsSection";
import { FormStatus } from "./sections/FormStatus";
import { FormActions } from "./sections/FormActions";

export function AdminCreateCaseForm() {
  const [title, setTitle] = React.useState("");
  const [deadlines, setDeadlines] = React.useState("");
  const [price, setPrice] = React.useState<number | "">("");
  const [caseType, setCaseType] = React.useState("");

  const [images, setImages] = React.useState<NewImageInput[]>([
    { url: "", alt: "" },
  ]);
  const [previewIndex, setPreviewIndex] = React.useState<number>(0);
  const [previewImageId, setPreviewImageId] = React.useState<string | null>(
    null
  );

  const [selectedExistingImageIds, setSelectedExistingImageIds] =
    React.useState<Set<string>>(new Set());
  const [selectedTagIds, setSelectedTagIds] = React.useState<Set<string>>(
    new Set()
  );

  const [rooms, setRooms] = React.useState<RoomFormValue[]>([]);

  const [submitting, setSubmitting] = React.useState(false);
  const [status, setStatus] = React.useState<{
    type: "success" | "error" | null;
    message: string;
  }>({ type: null, message: "" });

  const handleMainInfoChange = React.useCallback(
    (
      values: Partial<{
        title: string;
        deadlines: string;
        price: number | "";
        caseType: string;
      }>
    ) => {
      if (values.title !== undefined) setTitle(values.title);
      if (values.deadlines !== undefined) setDeadlines(values.deadlines);
      if (values.price !== undefined) setPrice(values.price);
      if (values.caseType !== undefined) setCaseType(values.caseType);
    },
    []
  );

  const updateImage = React.useCallback(
    <K extends keyof NewImageInput>(
      index: number,
      key: K,
      value: NewImageInput[K]
    ) => {
      setImages((prev) => {
        const next = [...prev];
        next[index] = { ...next[index], [key]: value };
        return next;
      });
    },
    []
  );

  const addImageRow = React.useCallback(() => {
    setImages((prev) => [...prev, { url: "", alt: "" }]);
  }, []);

  const removeImageRow = React.useCallback((index: number) => {
    setImages((prev) => {
      const next = prev.filter((_, i) => i !== index);
      if (next.length === 0) {
        next.push({ url: "", alt: "" });
      }
      setPreviewIndex((prevIdx) => {
        if (index === prevIdx) return 0;
        if (index < prevIdx) return Math.max(0, prevIdx - 1);
        return prevIdx;
      });
      return next;
    });
  }, []);

  const toggleExistingImage = React.useCallback((id: string) => {
    setSelectedExistingImageIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const toggleTag = React.useCallback((id: string) => {
    setSelectedTagIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const resetForm = React.useCallback(() => {
    setTitle("");
    setDeadlines("");
    setPrice("");
    setCaseType("");
    setImages([{ url: "", alt: "" }]);
    setPreviewIndex(0);
    setPreviewImageId(null);
    setSelectedTagIds(new Set());
    setSelectedExistingImageIds(new Set());
    setRooms([]);
  }, []);

  const selectPreviewFromExisting = React.useCallback((id: string) => {
    setPreviewImageId(id);
    setPreviewIndex(0);
  }, []);

  const selectPreviewFromNew = React.useCallback((idx: number) => {
    setPreviewImageId(null);
    setPreviewIndex(idx);
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus({ type: null, message: "" });

    const filteredImages = images.filter((img) => img.url.trim().length > 0);
    const existingCount = selectedExistingImageIds.size;
    if (filteredImages.length === 0 && existingCount === 0) {
      setStatus({
        type: "error",
        message: "Добавьте или выберите хотя бы одно изображение",
      });
      return;
    }
    const priceNumber =
      typeof price === "number" ? price : parseFloat(price || "0");
    if (
      !title.trim() ||
      !deadlines.trim() ||
      !caseType.trim() ||
      !priceNumber ||
      priceNumber <= 0
    ) {
      setStatus({
        type: "error",
        message: "Заполните название, тип, сроки и корректную цену",
      });
      return;
    }
    if (
      previewImageId == null &&
      (previewIndex < 0 || previewIndex >= filteredImages.length)
    ) {
      setStatus({
        type: "error",
        message: "Выберите корректное превью изображение",
      });
      return;
    }

    const normalizedRooms = rooms.filter((r) => {
      const hasMain =
        r.name.trim().length > 0 ||
        r.productName.trim().length > 0 ||
        r.description.trim().length > 0;
      const hasExisting = r.selectedImageIds.size > 0;
      const hasNew = r.newImages.some((img) => img.url.trim().length > 0);
      return hasMain || hasExisting || hasNew;
    });

    for (const room of normalizedRooms) {
      if (!room.name.trim() || !room.productName.trim()) {
        setStatus({
          type: "error",
          message: "В каждой комнате заполните название и продукт",
        });
        return;
      }
    }

    const payload: CreateCaseRequest = {
      title: title.trim(),
      deadlines: deadlines.trim(),
      price: priceNumber,
      type: caseType.trim() as CaseTypeFilter | undefined,
      imageIds: Array.from(selectedExistingImageIds),
      newImages: filteredImages,
      ...(previewImageId != null
        ? { previewImageId }
        : { previewFromNewImagesIndex: previewIndex }),
      tagIds: Array.from(selectedTagIds),
      ...(normalizedRooms.length > 0
        ? { rooms: normalizedRooms.map(roomFormToCreateRoomRequest) }
        : {}),
    };

    try {
      setSubmitting(true);
      await createCase(payload);
      setStatus({ type: "success", message: "Кейс успешно создан" });
      resetForm();
    } catch {
      setStatus({
        type: "error",
        message:
          "Ошибка при создании кейса. Проверьте данные и попробуйте снова",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className={cn("flex flex-col gap-4")} onSubmit={onSubmit}>
      <MainInfoSection
        title={title}
        deadlines={deadlines}
        price={price}
        caseType={caseType}
        onChange={handleMainInfoChange}
      />

      <ExistingImagesSection
        selectedIds={selectedExistingImageIds}
        previewImageId={previewImageId}
        onToggle={toggleExistingImage}
        onSelectPreview={selectPreviewFromExisting}
        previewGroupName="preview"
      />

      <NewImagesSection
        images={images}
        previewIndex={previewIndex}
        previewImageId={previewImageId}
        onUpdate={updateImage}
        onAdd={addImageRow}
        onRemove={removeImageRow}
        onSelectPreviewIndex={selectPreviewFromNew}
        previewGroupName="preview"
      />

      <TagsSection selectedIds={selectedTagIds} onToggle={toggleTag} />

      <RoomsSection rooms={rooms} onChange={setRooms} />

      <FormStatus status={status} />

      <FormActions submitting={submitting} onReset={resetForm} />
    </form>
  );
}
