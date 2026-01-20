"use client";

import React from "react";
import { Input } from "@/components/shared/ui";
import { cn } from "@/lib/utils";
import styles from "./MainInfoForm.module.scss";

type Props = {
  title: string;
  deadlines: string;
  price: number | "";
  caseType: string;
  onChange: (
    values: Partial<{
      title: string;
      deadlines: string;
      price: number | "";
      caseType: string;
    }>
  ) => void;
};

export function MainInfoForm(props: Props) {
  const { title, deadlines, price, caseType, onChange } = props;

  return (
    <div className={cn(styles.root)}>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        <label className="flex flex-col gap-1">
          <span className="text-sm text-muted-foreground">Название</span>
          <Input
            placeholder="Квартира на Невском"
            value={title}
            onChange={(e) => onChange({ title: e.target.value })}
            required
          />
        </label>
        <label className="flex flex-col gap-1">
          <span className="text-sm text-muted-foreground">Сроки</span>
          <Input
            placeholder="2 недели"
            value={deadlines}
            onChange={(e) => onChange({ deadlines: e.target.value })}
            required
          />
        </label>
        <label className="flex flex-col gap-1">
          <span className="text-sm text-muted-foreground">Цена</span>
          <Input
            type="number"
            inputMode="numeric"
            placeholder="120000"
            value={price}
            onChange={(e) => {
              const val = e.target.value;
              onChange({ price: val === "" ? "" : Number(val) });
            }}
            required
            min={0}
            step="1"
          />
        </label>
        <label className="flex flex-col gap-1 md:col-span-3">
          <span className="text-sm text-muted-foreground">Тип кейса</span>
          <select
            className={cn(
              "file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
              "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]",
              "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive"
            )}
            value={caseType}
            onChange={(e) => onChange({ caseType: e.target.value })}
            required
          >
            <option value="" disabled>
              Выберите тип
            </option>
            <option value="APARTMENT">квартира</option>
            <option value="HOUSE">частный дом</option>
            <option value="COMMERCE">коммерческий объект</option>
          </select>
        </label>
      </div>
    </div>
  );
}
