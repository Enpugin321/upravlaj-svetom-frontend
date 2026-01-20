"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { getTags } from "@/lib/api/tag";
import type { TagType, TagTypeType } from "@/components/shared/types/TagTypes";
import styles from "./TagsSelector.module.scss";

const TAG_TYPE_LABEL: Record<TagTypeType, string> = {
  PRODUCT: "Продукты",
  CONTROL_METHOD: "Методы контроля",
  TYPE_OF_WORK: "Типы работ",
};

type Props = {
  selectedIds: Set<string>;
  onToggle: (id: string) => void;
};

export function TagsSelector(props: Props) {
  const { selectedIds, onToggle } = props;

  const [tags, setTags] = React.useState<TagType[]>([]);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    let mounted = true;
    setLoading(true);
    setError(null);
    getTags()
      .then((data) => {
        if (mounted) setTags(data);
      })
      .catch(() => {
        if (mounted) setError("Не удалось загрузить теги");
      })
      .finally(() => mounted && setLoading(false));
    return () => {
      mounted = false;
    };
  }, []);

  const groupedTags = React.useMemo(() => {
    const groups: Record<TagTypeType, TagType[]> = {
      PRODUCT: [],
      CONTROL_METHOD: [],
      TYPE_OF_WORK: [],
    };
    for (const tag of tags) {
      groups[tag.type].push(tag);
    }
    return groups;
  }, [tags]);

  if (loading) {
    return <div className="text-sm text-muted-foreground">Загрузка тегов…</div>;
  }
  if (error) {
    return <div className="text-sm text-muted-foreground">{error}</div>;
  }

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {(Object.keys(groupedTags) as TagTypeType[]).map((group) => (
        <fieldset key={group} className={cn(styles.tagGroup)}>
          <legend className="text-sm font-medium">
            {TAG_TYPE_LABEL[group]}
          </legend>
          <div className={cn(styles.tagsGrid)}>
            {groupedTags[group].map((tag) => (
              <label className="inline-flex items-center gap-2" key={tag.id}>
                <input
                  type="checkbox"
                  checked={selectedIds.has(tag.id)}
                  onChange={() => onToggle(tag.id)}
                  className="h-4 w-4"
                />
                <span className="text-sm">{tag.label}</span>
              </label>
            ))}
          </div>
        </fieldset>
      ))}
    </div>
  );
}
