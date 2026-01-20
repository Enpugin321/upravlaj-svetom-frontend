"use client";

import * as React from "react";
import { Quiz } from "./Quiz";
import type { Answers, QuizStep } from "../types";

export type QuizClientProps = {
  steps: QuizStep[];
  initialAnswers?: Partial<Answers>;
};

export function QuizClient({ steps, initialAnswers }: QuizClientProps) {
  const handleSubmit = React.useCallback((answers: Answers) => {
    console.log("quiz answers", answers);
    alert("Спасибо! Мы скоро свяжемся.");
  }, []);

  return (
    <Quiz
      steps={steps}
      initialAnswers={initialAnswers}
      onSubmit={handleSubmit}
    />
  );
}

export default QuizClient;
