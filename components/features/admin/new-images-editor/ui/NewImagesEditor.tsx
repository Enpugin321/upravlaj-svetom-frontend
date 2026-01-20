"use client";

import React from "react";
import { Input, Button } from "@/components/shared/ui";
import { cn } from "@/lib/utils";
import type { NewImageInput } from "@/components/shared/types/FileTypes";
import styles from "./NewImagesEditor.module.scss";

type Props = {
  images: NewImageInput[];
  previewIndex: number;
  previewImageId: string | null;
  onUpdate: <K extends keyof NewImageInput>(
    index: number,
    key: K,
    value: NewImageInput[K]
  ) => void;
  onAdd: () => void;
  onRemove: (index: number) => void;
  onSelectPreviewIndex: (index: number) => void;
  previewGroupName: string;
};

export function NewImagesEditor(props: Props) {
  const {
    images,
    previewIndex,
    previewImageId,
    onUpdate,
    onAdd,
    onRemove,
    onSelectPreviewIndex,
    previewGroupName,
  } = props;

  return (
    <div className="flex flex-col gap-3">
      {images.map((img, idx) => (
        <div className={cn(styles.imageRow)} key={`img-${idx}`}>
          <input
            aria-label="Превью"
            type="radio"
            name={previewGroupName}
            checked={previewImageId == null && previewIndex === idx}
            onChange={() => onSelectPreviewIndex(idx)}
            className="h-4 w-4"
          />
          <Input
            placeholder="URL изображения"
            value={img.url}
            onChange={(e) => onUpdate(idx, "url", e.target.value)}
          />
          <Input
            placeholder="alt"
            value={img.alt}
            onChange={(e) => onUpdate(idx, "alt", e.target.value)}
          />
          <Button type="button" variant="outline" onClick={() => onRemove(idx)}>
            Удалить
          </Button>
        </div>
      ))}
      <div>
        <Button type="button" variant="secondary" onClick={onAdd}>
          Добавить изображение
        </Button>
      </div>
    </div>
  );
}
