import Image from "next/image";
import { AspectRatio } from "@/components/shared/ui/aspect-ratio";
import React from "react";

interface DeviceSchemeProps {
  className?: string;
}

export const DeviceScheme: React.FC<DeviceSchemeProps> = ({ className }) => {
  return (
    <section className={className}>
      <div className="relative w-full overflow-hidden rounded-[6px]">
        <AspectRatio ratio={1119.16 / 631.49}>
          <Image
            src="/figma/sliding/device-scheme1.jpg"
            alt="Устройство электрокарниза"
            fill
            className="object-contain"
            priority={false}
            sizes="100vw"
          />
        </AspectRatio>
      </div>
    </section>
  );
};
