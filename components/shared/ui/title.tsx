import React from "react";
import { VectorIcon } from "./vector-icon";
import { cn } from "@/lib/utils";

interface Props {
  className?: string;
  title: string;
}

export const Title: React.FC<Props> = ({ title, className }) => {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <VectorIcon
        colorHex="#3a3931"
        width={16}
        height={16}
        className="rotate-180"
      />
      <h2 className="text-graphite font-unbounded font-extralight text-xl mb-1">
        {title}
      </h2>
      <VectorIcon colorHex="#3a3931" width={16} height={16} />
    </div>
  );
};
