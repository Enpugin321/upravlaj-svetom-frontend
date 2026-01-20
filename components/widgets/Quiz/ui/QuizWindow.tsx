"use client";

import * as React from "react";
import { Progress } from "@/components/shared/ui";
import { Container } from "@/components/shared/ui";
import { cn } from "@/lib/utils";
import styles from "./QuizWindow.module.scss";

export type QuizWindowProps = {
  title: string;
  subtitle?: string;
  progress: number;
  children: React.ReactNode;
  footer?: React.ReactNode;
};

export function QuizWindow({
  title,
  subtitle,
  progress,
  children,
  footer,
}: QuizWindowProps) {
  return (
    <Container>
      <section
        className={cn(
          styles.window,
          "w-full max-w-[1320px] mx-auto p-5 sm:p-10 border border-[#C4C4C4] rounded-[6px] flex flex-col gap-10 overflow-hidden"
        )}
      >
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <h2 className="text-base sm:text-2xl font-unbounded text-graphite">
                {title}
              </h2>
              {subtitle ? (
                <p className="text-muted-foreground">{subtitle}</p>
              ) : null}
            </div>
            <div className="w-40 hidden sm:block">
              <Progress value={progress} />
            </div>
          </div>
          <div className="sm:hidden">
            <Progress value={progress} />
          </div>
        </div>

        <div className={cn(styles.content, "flex-1 min-h-0 pb-4 sm:pb-6")}>
          {children}
        </div>

        <div className="w-full h-px bg-gray-custom" />

        {footer ? (
          <div className="mt-auto flex items-center justify-between gap-3">
            {footer}
          </div>
        ) : null}
      </section>
    </Container>
  );
}
