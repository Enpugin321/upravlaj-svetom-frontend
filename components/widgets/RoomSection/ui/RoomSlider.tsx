"use client";

import "swiper/css";
import { Swiper, SwiperSlide } from "swiper/react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import s from "./RoomSlider.module.scss";

export function RoomSlider({
  images,
}: {
  images: { url: string; alt: string }[];
}) {
  return (
    <div className={s.root}>
      <div className={cn(s.wrapper)}>
        <Swiper
          slidesPerView="auto"
          centeredSlides
          loop={true}
          spaceBetween={12}
          breakpoints={{
            640: { spaceBetween: 16 },
            1024: { spaceBetween: 20 },
            1280: { spaceBetween: 24 },
          }}
        >
          {images.map((img, i) => (
            <SwiperSlide key={i} className={cn(s.slide, "aspect-square")}>
              <Image
                src={img.url}
                alt={img.alt}
                width={600}
                height={600}
                className="w-full h-full object-cover"
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}
