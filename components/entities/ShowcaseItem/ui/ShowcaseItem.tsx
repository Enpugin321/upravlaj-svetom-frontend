import React, { memo } from "react";
import { cn } from "@/lib/utils";
import styles from "./ShowcaseItem.module.scss";
import { AnimatedArrow, Badge } from "@/components/shared/ui";
import Link from "next/link";

type Props = {
  className?: string;
  imageSrc?: string;
  alt?: string;
  date?: Date;
  price?: string;
  title?: string;
  id?: string;
};

const DEFAULT_IMAGE =
  "https://optim.tildacdn.com/tild6166-3334-4335-a563-333462346663/-/format/webp/2023-12-17_15-48-47.jpg.webp";

const ShowcaseItemBase: React.FC<Props> = ({
  className,
  imageSrc = DEFAULT_IMAGE,
  alt = "Showcase image",
  date,
  price,
  title,
  id,
}) => {
  return (
    <Link href={`/case/${id}`}>
      <div
        className={cn(
          "flex items-end relative aspect-square overflow-hidden group rounded-[6px]",
          styles.root,
          className,
        )}
      >
        <img
          src={imageSrc}
          alt={alt}
          className="h-full w-full object-cover relative group-hover:scale-105 transition-all duration-1000"
        />
        <div className={cn(styles.overlay)} />
        <Badge className="bg-white text-graphite font-light absolute top-4 right-4">
          {date
            ? new Date(date)
                .toLocaleDateString("ru-RU", {
                  month: "long",
                  year: "numeric",
                })
                .replace(" г.", "")
            : ""}
        </Badge>

        <div className="absolute bottom-4 left-4 right-4 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div className="max-w-80">
            <h3 className="text-white font-unbounded text-2xl">{price}</h3>
            <h4 className="text-white font-unbounded font-extralight text-xl">
              {title}
            </h4>
          </div>
          <div className="hidden md:flex gap-1 items-center">
            <p className="text-white font-ligh mb-1">смотреть кейс</p>
            <AnimatedArrow
              color="white"
              initialLength={60}
              finalLength={100}
              direction="right"
              durationMs={1000}
              tipSize={20}
            />
          </div>
        </div>
      </div>
    </Link>
  );
};

export const ShowcaseItem = memo(ShowcaseItemBase);
