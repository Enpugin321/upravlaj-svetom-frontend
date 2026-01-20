"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { TagsSelector } from "@/components/features/admin/tags-selector";

type Props = {
  selectedIds: Set<string>;
  onToggle: (id: string) => void;
};

function TagsSectionImpl({ selectedIds, onToggle }: Props) {
  return (
    <section className={cn("flex flex-col gap-2")}>
      <h2 className={cn("text-lg font-bold")}>Теги</h2>
      <TagsSelector selectedIds={selectedIds} onToggle={onToggle} />
    </section>
  );
}

export const TagsSection = React.memo(TagsSectionImpl);
