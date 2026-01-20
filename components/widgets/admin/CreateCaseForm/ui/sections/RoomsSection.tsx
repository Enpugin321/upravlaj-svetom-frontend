"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { Button, Input, Textarea } from "@/components/shared/ui";
import type { NewImageInput } from "@/components/shared/types/FileTypes";
import type { CreateRoomRequest } from "@/components/shared/types/CaseTypes";
import { ExistingImagesMultiPicker } from "@/components/features/admin/existing-images-multi-picker";
import { NewImagesListEditor } from "@/components/features/admin/new-images-list-editor";

export type RoomFormValue = {
  name: string;
  productName: string;
  description: string;
  selectedImageIds: Set<string>;
  newImages: NewImageInput[];
};

type Props = {
  rooms: RoomFormValue[];
  onChange: (rooms: RoomFormValue[]) => void;
};

function createEmptyRoom(): RoomFormValue {
  return {
    name: "",
    productName: "",
    description: "",
    selectedImageIds: new Set(),
    newImages: [{ url: "", alt: "" }],
  };
}

function RoomsSectionImpl({ rooms, onChange }: Props) {
  const updateRoom = React.useCallback(
    (index: number, patch: Partial<Omit<RoomFormValue, "selectedImageIds">>) => {
      onChange(
        rooms.map((r, i) => (i === index ? { ...r, ...patch } : r))
      );
    },
    [onChange, rooms]
  );

  const toggleRoomExistingImage = React.useCallback(
    (roomIndex: number, imageId: string) => {
      const nextRooms = rooms.map((r, i) => {
        if (i !== roomIndex) return r;
        const next = new Set(r.selectedImageIds);
        if (next.has(imageId)) next.delete(imageId);
        else next.add(imageId);
        return { ...r, selectedImageIds: next };
      });
      onChange(nextRooms);
    },
    [onChange, rooms]
  );

  const updateRoomNewImage = React.useCallback(
    <K extends keyof NewImageInput>(
      roomIndex: number,
      index: number,
      key: K,
      value: NewImageInput[K]
    ) => {
      onChange(
        rooms.map((r, i) => {
          if (i !== roomIndex) return r;
          const nextImages = [...r.newImages];
          nextImages[index] = { ...nextImages[index], [key]: value };
          return { ...r, newImages: nextImages };
        })
      );
    },
    [onChange, rooms]
  );

  const addRoomNewImageRow = React.useCallback(
    (roomIndex: number) => {
      onChange(
        rooms.map((r, i) =>
          i === roomIndex ? { ...r, newImages: [...r.newImages, { url: "", alt: "" }] } : r
        )
      );
    },
    [onChange, rooms]
  );

  const removeRoomNewImageRow = React.useCallback(
    (roomIndex: number, index: number) => {
      onChange(
        rooms.map((r, i) => {
          if (i !== roomIndex) return r;
          const nextImages = r.newImages.filter((_, imgIdx) => imgIdx !== index);
          return {
            ...r,
            newImages: nextImages.length === 0 ? [{ url: "", alt: "" }] : nextImages,
          };
        })
      );
    },
    [onChange, rooms]
  );

  const addRoom = React.useCallback(() => {
    onChange([...rooms, createEmptyRoom()]);
  }, [onChange, rooms]);

  const removeRoom = React.useCallback(
    (index: number) => {
      onChange(rooms.filter((_, i) => i !== index));
    },
    [onChange, rooms]
  );

  return (
    <section className={cn("flex flex-col gap-2")}>
      <div className="flex items-center justify-between gap-3">
        <h2 className={cn("text-lg font-bold")}>Комнаты</h2>
        <Button type="button" variant="secondary" onClick={addRoom}>
          Добавить комнату
        </Button>
      </div>

      {rooms.length === 0 ? (
        <div className="text-sm text-muted-foreground">
          Комнаты не добавлены (можно оставить пустым).
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {rooms.map((room, idx) => (
            <div key={`room-${idx}`} className="rounded-md border p-4">
              <div className="mb-3 flex items-center justify-between gap-3">
                <div className="text-sm font-medium">Комната {idx + 1}</div>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => removeRoom(idx)}
                >
                  Удалить
                </Button>
              </div>

              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                <label className="flex flex-col gap-1">
                  <span className="text-sm text-muted-foreground">Название</span>
                  <Input
                    placeholder="Гостиная"
                    value={room.name}
                    onChange={(e) => updateRoom(idx, { name: e.target.value })}
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="text-sm text-muted-foreground">Продукт</span>
                  <Input
                    placeholder="Портьеры"
                    value={room.productName}
                    onChange={(e) =>
                      updateRoom(idx, { productName: e.target.value })
                    }
                  />
                </label>
                <label className="flex flex-col gap-1 md:col-span-2">
                  <span className="text-sm text-muted-foreground">Описание</span>
                  <Textarea
                    placeholder="Ткань блэкаут"
                    value={room.description}
                    onChange={(e) =>
                      updateRoom(idx, { description: e.target.value })
                    }
                  />
                </label>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <div className="text-sm font-medium">
                    Подключить существующие изображения
                  </div>
                  <ExistingImagesMultiPicker
                    selectedIds={room.selectedImageIds}
                    onToggle={(id) => toggleRoomExistingImage(idx, id)}
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <div className="text-sm font-medium">
                    Создать новые изображения
                  </div>
                  <NewImagesListEditor
                    images={room.newImages}
                    onUpdate={(imgIdx, key, value) =>
                      updateRoomNewImage(idx, imgIdx, key, value)
                    }
                    onAdd={() => addRoomNewImageRow(idx)}
                    onRemove={(imgIdx) => removeRoomNewImageRow(idx, imgIdx)}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export const RoomsSection = React.memo(RoomsSectionImpl);

export function roomFormToCreateRoomRequest(room: RoomFormValue): CreateRoomRequest {
  const newImages = room.newImages.filter((img) => img.url.trim().length > 0);
  return {
    name: room.name,
    productName: room.productName,
    ...(room.description.trim() ? { description: room.description.trim() } : {}),
    ...(room.selectedImageIds.size > 0
      ? { imageIds: Array.from(room.selectedImageIds) }
      : {}),
    ...(newImages.length > 0 ? { newImages } : {}),
  };
}


