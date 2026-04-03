"use client";

import * as React from "react";
import type { QuestionRendererProps, SingleStep } from "../../types";
import { cn } from "@/lib/utils";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import Image from "next/image";

export function SingleChoice({
  step,
  value,
  onChange,
}: QuestionRendererProps<SingleStep>) {
  const selectedId = typeof value === "string" ? value : undefined;
  const swiperRef = React.useRef<any>(null);
  const [showPrev, setShowPrev] = React.useState(false);
  const [showNext, setShowNext] = React.useState(false);

  const updateNav = React.useCallback((swiper: any) => {
    if (!swiper) return;
    const total = swiper.slides?.length ?? 0;
    const spvRaw = swiper.params?.slidesPerView;
    const spv = typeof spvRaw === "number" ? spvRaw : 1;
    const hideAll = total <= spv;
    setShowPrev(!hideAll && !swiper.isBeginning);
    setShowNext(!hideAll && !swiper.isEnd);
  }, []);

  return (
    <div className="space-y-4">
      <div className="relative">
        <Swiper
          slidesPerView={2}
          spaceBetween={12}
          breakpoints={{
            768: { slidesPerView: 3, spaceBetween: 16 },
          }}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
            updateNav(swiper);
          }}
          onInit={(swiper) => updateNav(swiper)}
          onSlideChange={(swiper) => updateNav(swiper)}
          onResize={(swiper) => updateNav(swiper)}
          onBreakpoint={(swiper) => updateNav(swiper)}
        >
          {step.options.map((opt) => {
            const isActive = selectedId === opt.id;
            return (
              <SwiperSlide key={opt.id}>
                <button
                  type="button"
                  onClick={() => onChange(opt.id)}
                  className={cn(
                    "w-full text-left border border-[#C4C4C4] rounded-[6px] p-4 transition-all duration-200 hover:border-graphite/30 hover:shadow-md",
                    isActive && "border-bronze ring-2 ring-bronze/30 shadow-sm"
                  )}
                >
                  <div className="flex flex-col gap-3">
                    {opt.iconUrl ? (
                      <img src={opt.iconUrl} alt="" className="size-6" />
                    ) : opt.imageUrl ? (
                      <img
                        src={opt.imageUrl}
                        alt=""
                        className="w-full aspect-square object-cover rounded-[6px]"
                      />
                    ) : null}
                    <div>
                      <div className="text-graphite text-xl font-extralight font-unbounded">
                        {opt.label}
                      </div>
                      {opt.description ? (
                        <div className="text-sm font-sans text-muted-foreground mt-1">
                          {opt.description}
                        </div>
                      ) : null}
                    </div>
                  </div>
                </button>
              </SwiperSlide>
            );
          })}
        </Swiper>

        <button
          type="button"
          aria-label="Предыдущий"
          onClick={() => swiperRef.current?.slidePrev()}
          className={cn(
            "absolute left-0 top-1/2 -translate-y-1/2 z-10 p-2 md:p-3 rounded-full bg-white border shadow-sm",
            !showPrev && "hidden"
          )}
        >
          <Image
            src="/icons/shortArrow.svg"
            alt=""
            width={20}
            height={20}
            className="rotate-90"
          />
        </button>

        <button
          type="button"
          aria-label="Следующий"
          onClick={() => swiperRef.current?.slideNext()}
          className={cn(
            "absolute right-0 top-1/2 -translate-y-1/2 z-10 p-2 md:p-3 rounded-full bg-white border shadow-sm",
            !showNext && "hidden"
          )}
        >
          <Image
            src="/icons/shortArrow.svg"
            alt=""
            width={20}
            height={20}
            className="rotate-270"
          />
        </button>
      </div>
    </div>
  );
}
