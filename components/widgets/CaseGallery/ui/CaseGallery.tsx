"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Thumbs } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper/types";

import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/thumbs";

import { AspectRatio } from "@/components/shared/ui/aspect-ratio";
import { cn } from "@/lib/utils";
import type { ImageType } from "@/components/shared/types/FileTypes";

import styles from "./CaseGallery.module.scss";

export type CaseGalleryProps = {
  images: ImageType[];
  className?: string;
};

export const CaseGallery: React.FC<CaseGalleryProps> = ({
  images,
  className,
}) => {
  console.log(images);
  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperType | null>(null);

  if (!images || images.length === 0) {
    return null;
  }

  return (
    <div className={cn(styles.root, className)}>
      <div className={cn(styles.main)}>
        <Swiper
          modules={[Thumbs]}
          spaceBetween={8}
          slidesPerView={1}
          thumbs={{
            // avoid passing destroyed swiper instance
            swiper:
              thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null,
          }}
        >
          {images.map((image, idx) => (
            <SwiperSlide key={image.id ?? idx}>
              <AspectRatio ratio={1}>
                <div className="relative w-full h-full rounded-[6px] overflow-hidden">
                  <Image
                    src={image.url}
                    alt={image.alt || "Case image"}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                    priority={idx === 0}
                  />
                </div>
              </AspectRatio>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <div className={cn(styles.thumbs)}>
        <Swiper
          modules={[FreeMode, Thumbs]}
          onSwiper={setThumbsSwiper}
          spaceBetween={8}
          freeMode
          watchSlidesProgress
          slidesPerView={4}
        >
          {images.map((image, idx) => (
            <SwiperSlide key={image.id ?? `thumb-${idx}`}>
              <div
                className={cn(
                  styles.thumbItem,
                  "overflow-hidden rounded-[6px]"
                )}
              >
                <AspectRatio ratio={1}>
                  <div className="relative w-full h-full">
                    <Image
                      src={image.url}
                      alt={image.alt || "Case thumbnail"}
                      fill
                      sizes="(max-width: 768px) 25vw, 10vw"
                      className="object-cover"
                    />
                  </div>
                </AspectRatio>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};
