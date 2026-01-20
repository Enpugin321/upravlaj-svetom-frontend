"use client";

import React from "react";
import { Button } from "@/components/shared/ui";

type Props = {
  submitting: boolean;
  onReset: () => void;
};

function FormActionsImpl({ submitting, onReset }: Props) {
  return (
    <div className="flex gap-3">
      <Button type="submit" disabled={submitting}>
        {submitting ? "Создание…" : "Создать кейс"}
      </Button>
      <Button
        type="button"
        variant="outline"
        onClick={onReset}
        disabled={submitting}
      >
        Очистить
      </Button>
    </div>
  );
}

export const FormActions = React.memo(FormActionsImpl);
