"use client";

import * as React from "react";
import type { ContactStep, QuestionRendererProps } from "../../types";
import { Input } from "@/components/shared/ui";

export function ContactQuestion({
  step,
  value,
  onChange,
}: QuestionRendererProps<ContactStep>) {
  const v = (value as { name?: string; phone?: string }) || {};
  const [name, setName] = React.useState<string>(v.name ?? "");
  const [phone, setPhone] = React.useState<string>(v.phone ?? "");

  React.useEffect(() => {
    onChange({ name, phone });
  }, [name, phone, onChange]);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-2xl">
      <div className="space-y-1.5">
        <label className="text-sm text-muted-foreground">Имя</label>
        <Input
          placeholder="Ваше имя"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>
      <div className="space-y-1.5">
        <label className="text-sm text-muted-foreground">Телефон</label>
        <Input
          placeholder="+7 9XX XXX XX XX"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
      </div>
    </div>
  );
}
