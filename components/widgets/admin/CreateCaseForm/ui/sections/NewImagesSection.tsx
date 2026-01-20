"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { NewImagesEditor } from "@/components/features/admin/new-images-editor";
import type { NewImageInput } from "@/components/shared/types/FileTypes";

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

function NewImagesSectionImpl({
  images,
  previewIndex,
  previewImageId,
  onUpdate,
  onAdd,
  onRemove,
  onSelectPreviewIndex,
  previewGroupName,
}: Props) {
  return (
    <section className={cn("flex flex-col gap-2")}>
      <h2 className={cn("text-lg font-bold")}>Изображения и превью</h2>
      <NewImagesEditor
        images={images}
        previewIndex={previewIndex}
        previewImageId={previewImageId}
        onUpdate={onUpdate}
        onAdd={onAdd}
        onRemove={onRemove}
        onSelectPreviewIndex={onSelectPreviewIndex}
        previewGroupName={previewGroupName}
      />
    </section>
  );
}

export const NewImagesSection = React.memo(NewImagesSectionImpl);
