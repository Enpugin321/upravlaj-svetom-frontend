export type QuestionType =
  | "single"
  | "multiple"
  | "slider"
  | "number"
  | "chips"
  | "text"
  | "contact"; // final step: name + phone

export type QuizOption = {
  id: string;
  label: string;
  description?: string;
  iconUrl?: string;
  imageUrl?: string;
};

export type BaseStep = {
  id: string;
  type: QuestionType;
  title: string;
  subtitle?: string;
  required?: boolean;
  nextButtonLabel?: string; // e.g. "Далее"
};

export type SingleStep = BaseStep & {
  type: "single";
  options: QuizOption[];
};

export type MultiStep = BaseStep & {
  type: "multiple";
  options: QuizOption[];
  maxSelections?: number;
};

export type SliderStep = BaseStep & {
  type: "slider";
  min: number;
  max: number;
  step?: number;
  defaultValue?: number | [number, number]; // single or range
  range?: boolean; // default false
  formatValue?: (v: number | [number, number]) => string;
};

export type NumberStep = BaseStep & {
  type: "number";
  min?: number;
  max?: number;
  placeholder?: string;
  suffix?: string; // e.g. "см"
};

export type ChipsStep = BaseStep & {
  type: "chips";
  options: QuizOption[];
  maxSelections?: number;
};

export type TextStep = BaseStep & {
  type: "text";
  placeholder?: string;
  maxLength?: number;
};

export type ContactStep = BaseStep & {
  type: "contact";
};

export type QuizStep =
  | SingleStep
  | MultiStep
  | SliderStep
  | NumberStep
  | ChipsStep
  | TextStep
  | ContactStep;

export type Answers = Record<string, unknown> & {
  // convention examples
  // single: string (optionId)
  // multiple/chips: string[] (optionIds)
  // slider: number | [number, number]
  // number: number
  // text: string
  // contact: { name: string; phone: string }
};

export type QuizProps = {
  steps: QuizStep[];
  initialAnswers?: Partial<Answers>;
  onSubmit: (answers: Answers) => void; // local for v1
};

export type QuestionRendererProps<TStep extends QuizStep = QuizStep> = {
  step: TStep;
  value: unknown; // typed per step inside component
  onChange: (value: unknown) => void;
};
