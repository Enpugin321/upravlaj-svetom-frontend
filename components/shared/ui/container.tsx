import * as React from "react";

import { cn } from "@/lib/utils";

type ContainerProps = React.ComponentProps<"div">;

export function Container({ className, ...props }: ContainerProps) {
  return (
    <div
      data-slot="container"
      className={cn(
        "mx-auto w-full max-w-[1440px] px-[10px] md:px-8 lg:px-[10px] xl:px-[60px]",
        className
      )}
      {...props}
    />
  );
}
