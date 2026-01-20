"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { MainInfoForm } from "@/components/features/admin/main-info";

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

function MainInfoSectionImpl({
  title,
  deadlines,
  price,
  caseType,
  onChange,
}: Props) {
  return (
    <section className={cn("flex flex-col gap-2")}>
      <h2 className={cn("text-lg font-bold")}>Основная информация</h2>
      <MainInfoForm
        title={title}
        deadlines={deadlines}
        price={price}
        caseType={caseType}
        onChange={onChange}
      />
    </section>
  );
}

export const MainInfoSection = React.memo(MainInfoSectionImpl);
