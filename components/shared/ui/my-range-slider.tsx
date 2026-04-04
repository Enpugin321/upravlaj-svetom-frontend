"use client";
import { useEffect, useRef, useState } from "react";

type SliderType = {
  min: number;
  max: number;
  setOutsideValue?: React.Dispatch<React.SetStateAction<number>>;
  rangeColor?: string;
};

export const MyRangeSlider = ({
  min,
  max,
  setOutsideValue,
  rangeColor = "black",
}: SliderType) => {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    console.log(slider.getBoundingClientRect());

    const handleMove = (clientX: number) => {
      const rect = slider?.getBoundingClientRect();
      let x = clientX - rect.left;
      x = Math.max(0, Math.min(x, rect.width)); // пределы значений x
      const effectiveStart = rect.width * 0.03;
      const effectiveWidth = rect.width - effectiveStart; // визуально заполнение шкалы в минимуме равно 2%, это место выделено под thumb

      const normalizedX = Math.max(
        0,
        Math.min(x - effectiveStart, effectiveWidth),
      );

      const convertedX = min + (normalizedX / effectiveWidth) * (max - min);

      console.log(Math.round(convertedX));

      setOutsideValue ? setOutsideValue(Math.round(convertedX)) : null;
      setValue(x);
    };

    const handleMouseMove = (event: MouseEvent) => handleMove(event.clientX);

    const handleTouchMove = (event: TouchEvent) => {
      event.preventDefault();
      const clientX = event.touches[0].clientX;
      handleMove(clientX);
    };

    const handleMouseDown = (event: MouseEvent) => {
      window.addEventListener("mousemove", handleMouseMove);
    };

    const handleMouseUp = (event: MouseEvent) => {
      window.removeEventListener("mousemove", handleMouseMove);
    };

    const handleTouchDown = (event: TouchEvent) => {
      window.addEventListener("touchmove", handleTouchMove, { passive: false });
    };

    const handleTouchUp = (event: TouchEvent) => {
      window.removeEventListener("touchmove", handleTouchMove);
    };

    slider.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);

    slider.addEventListener("touchstart", handleTouchDown);
    window.addEventListener("touchend", handleTouchUp);

    return () => {
      slider.removeEventListener("mousedown", handleMouseDown);
      slider.removeEventListener("touchstart", handleTouchDown);
    };
  }, []);

  return (
    <div
      ref={sliderRef}
      className="rounded-2xl overflow-hidden h-11 w-full flex items-center bg-gray-200 text-white"
    >
      <div
        style={{ width: value, backgroundColor: rangeColor }}
        className="relative h-full min-w-[3%]"
      >
        <div className="absolute right-1.5 top-1/2 -translate-y-1/2 w-1 h-[70%] rounded-3xl bg-white/30"></div>
      </div>
    </div>
  );
};
