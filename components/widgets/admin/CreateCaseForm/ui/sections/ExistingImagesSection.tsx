"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { ExistingImagesPicker } from "@/components/features/admin/existing-images-picker";

type Props = {
  selectedIds: Set<string>;
  previewImageId: string | null;
  onToggle: (id: string) => void;
  onSelectPreview: (id: string) => void;
  previewGroupName: string;
};

function ExistingImagesSectionImpl({
  selectedIds,
  previewImageId,
  onToggle,
  onSelectPreview,
  previewGroupName,
}: Props) {
  return (
    <section className={cn("flex flex-col gap-2")}>
      <h2 className={cn("text-lg font-bold")}>Существующие изображения</h2>
      <ExistingImagesPicker
        selectedIds={selectedIds}
        previewImageId={previewImageId}
        onToggle={onToggle}
        onSelectPreview={onSelectPreview}
        previewGroupName={previewGroupName}
      />
    </section>
  );
}

export const ExistingImagesSection = React.memo(ExistingImagesSectionImpl);
