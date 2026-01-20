"use client";

import React from "react";
import { cn } from "@/lib/utils";

export type FormStatusState = {
  type: "success" | "error" | null;
  message: string;
};

type Props = {
  status: FormStatusState;
};

function FormStatusImpl({ status }: Props) {
  if (!status.type) return null;
  return (
    <div
      className={cn(
        "rounded-md px-3 py-2 text-sm",
        status.type === "success"
          ? "bg-green-100 text-green-900 dark:bg-green-900/30 dark:text-green-200"
          : "bg-red-100 text-red-900 dark:bg-red-900/30 dark:text-red-200"
      )}
    >
      {status.message}
    </div>
  );
}

export const FormStatus = React.memo(FormStatusImpl);
