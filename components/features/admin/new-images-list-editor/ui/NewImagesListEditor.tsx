"use client";

import React from "react";
import { Button, Input } from "@/components/shared/ui";
import { cn } from "@/lib/utils";
import type { NewImageInput } from "@/components/shared/types/FileTypes";
import styles from "./NewImagesListEditor.module.scss";

type Props = {
  images: NewImageInput[];
  onUpdate: <K extends keyof NewImageInput>(
    index: number,
    key: K,
    value: NewImageInput[K]
  ) => void;
  onAdd: () => void;
  onRemove: (index: number) => void;
};

export function NewImagesListEditor(props: Props) {
  const { images, onUpdate, onAdd, onRemove } = props;

  return (
    <div className="flex flex-col gap-3">
      {images.map((img, idx) => (
        <div className={cn(styles.imageRow)} key={`img-${idx}`}>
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


