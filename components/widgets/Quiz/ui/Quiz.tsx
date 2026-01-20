"use client";

import * as React from "react";
import type { Answers, QuizProps, QuizStep } from "../types";
import { isStepValid } from "../utils/validators";
import { QuizWindow } from "./QuizWindow";
import { Button } from "@/components/shared/ui";
import { SingleChoice } from "./questions/SingleChoice";
import { MultiChoice } from "./questions/MultiChoice";
import { SliderQuestion } from "./questions/SliderQuestion";
import { NumberInputQuestion } from "./questions/NumberInput";
import { ChipsQuestion } from "./questions/ChipsQuestion";
import { TextQuestion } from "./questions/TextQuestion";
import { ContactQuestion } from "./questions/ContactQuestion";
import Image from "next/image";
import { ShortArrowIcon } from "@/components/shared/ui";

export function Quiz({ steps, initialAnswers, onSubmit }: QuizProps) {
  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [answers, setAnswers] = React.useState<Record<string, unknown>>(() => ({
    ...(initialAnswers ?? {}),
  }));

  const total = steps.length;
  const current = steps[currentIndex];
  const value = answers[current.id];

  const progress = Math.round(((currentIndex + 1) / total) * 100);

  const valid = React.useMemo(
    () => isStepValid(current, value),
    [current, value]
  );

  const setValue = React.useCallback(
    (v: unknown) => {
      setAnswers((prev) => ({ ...prev, [current.id]: v }));
    },
    [current.id]
  );

  function handlePrev() {
    setCurrentIndex((i) => Math.max(0, i - 1));
  }

  function handleNext() {
    if (currentIndex < total - 1) {
      setCurrentIndex((i) => Math.min(total - 1, i + 1));
    } else {
      // last step -> submit
      onSubmit(answers as Answers);
    }
  }

  function renderQuestion(step: QuizStep) {
    switch (step.type) {
      case "single":
        return <SingleChoice step={step} value={value} onChange={setValue} />;
      case "multiple":
        return <MultiChoice step={step} value={value} onChange={setValue} />;
      case "chips":
        return <ChipsQuestion step={step} value={value} onChange={setValue} />;
      case "slider":
        return <SliderQuestion step={step} value={value} onChange={setValue} />;
      case "number":
        return (
          <NumberInputQuestion step={step} value={value} onChange={setValue} />
        );
      case "text":
        return <TextQuestion step={step} value={value} onChange={setValue} />;
      case "contact":
        return (
          <ContactQuestion step={step} value={value} onChange={setValue} />
        );
      default:
        return <div>Неизвестный тип вопроса</div>;
    }
  }

  const isFirst = currentIndex === 0;
  const isLast = currentIndex === total - 1;

  const nextLabel = isLast
    ? "Отправить"
    : current.nextButtonLabel ?? "следующий шаг";

  return (
    <QuizWindow
      title={current.title}
      subtitle={current.subtitle}
      progress={progress}
      footer={
        <>
          <Button variant="outline" onClick={handlePrev} disabled={isFirst}>
            Назад
          </Button>
          <div className="flex-1" />
          <Button
            className="flex px-6 py-6 items-center font-semibold text-sm hover:bg-bronze/90 gap-3 text-white bg-bronze"
            onClick={handleNext}
            disabled={!valid}
          >
            {nextLabel}
            <ShortArrowIcon colorHex="#FFFFFF" />
          </Button>
        </>
      }
    >
      {renderQuestion(current)}
    </QuizWindow>
  );
}

export default Quiz;
