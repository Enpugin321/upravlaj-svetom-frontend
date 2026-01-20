import Image from "next/image";
import Link from "next/link";
import type React from "react";
import { cn } from "@/lib/utils";
import styles from "./CatalogItem.module.css";

interface Props {
  className?: string;
  img: string;
  title?: string;
  href?: string;
}

export const CatalogItem: React.FC<Props> = ({
  className = "",
  img,
  title = "Электрокарниз для раздвижных штор",
  href,
}) => {
  const content = (
    <>
      <div className={cn(styles.tileGrid, " min-h-0 gap-1 sm:gap-4")}>
        <div className={cn(styles.media, "relative min-h-0")}>
          <Image
            src={img || "/placeholder.svg"}
            alt={title}
            fill
            className="object-cover object-center"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        </div>
        <div
          className={cn(
            styles.title,
            "text-graphite font-manrope text-xs sm:text-[16px]"
          )}
          aria-hidden={false}
        >
          {title}
        </div>
      </div>
    </>
  );

  const commonClassName = cn(
    "isolate w-full aspect-square border border-gray-custom overflow-hidden ",
    className,
    styles.root
  );

  if (href) {
    return (
      <Link href={href} className={commonClassName} aria-label={title}>
        {content}
      </Link>
    );
  }

  return <div className={commonClassName}>{content}</div>;
};
