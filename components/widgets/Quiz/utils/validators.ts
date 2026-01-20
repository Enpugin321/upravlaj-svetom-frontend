import type {
  ChipsStep,
  ContactStep,
  MultiStep,
  NumberStep,
  QuizStep,
  SingleStep,
  SliderStep,
  TextStep,
} from "../types";

function isNil(v: unknown): v is null | undefined {
  return v === null || v === undefined;
}

function isNonEmptyString(v: unknown): v is string {
  return typeof v === "string" && v.trim().length > 0;
}

function isStringArray(v: unknown): v is string[] {
  return Array.isArray(v) && v.every((x) => typeof x === "string");
}

function isNumber(v: unknown): v is number {
  return typeof v === "number" && !Number.isNaN(v);
}

function isNumberTuple(v: unknown): v is [number, number] {
  return (
    Array.isArray(v) &&
    v.length === 2 &&
    typeof v[0] === "number" &&
    typeof v[1] === "number" &&
    !Number.isNaN(v[0]) &&
    !Number.isNaN(v[1])
  );
}

function validateSingle(step: SingleStep, value: unknown) {
  if (isNil(value)) return !step.required;
  const ok = isNonEmptyString(value);
  return step.required ? ok : true;
}

function validateMultiple(step: MultiStep, value: unknown) {
  if (isNil(value)) return !step.required;
  if (!isStringArray(value)) return false;
  if (step.required && value.length === 0) return false;
  if (
    typeof step.maxSelections === "number" &&
    value.length > step.maxSelections
  )
    return false;
  return true;
}

function validateChips(step: ChipsStep, value: unknown) {
  return validateMultiple(step as unknown as MultiStep, value);
}

function inRange(n: number, min?: number, max?: number) {
  if (typeof min === "number" && n < min) return false;
  if (typeof max === "number" && n > max) return false;
  return true;
}

function validateSlider(step: SliderStep, value: unknown) {
  if (isNil(value)) return !step.required;
  if (step.range) {
    if (!isNumberTuple(value)) return false;
    const [a, b] = value;
    if (!inRange(a, step.min, step.max)) return false;
    if (!inRange(b, step.min, step.max)) return false;
    return true;
  } else {
    if (!isNumber(value)) return false;
    return inRange(value, step.min, step.max);
  }
}

function validateNumber(step: NumberStep, value: unknown) {
  if (isNil(value)) return !step.required;
  if (!isNumber(value)) return false;
  return inRange(value, step.min, step.max);
}

function validateText(step: TextStep, value: unknown) {
  if (isNil(value)) return !step.required;
  if (typeof value !== "string") return false;
  if (step.required && value.trim().length === 0) return false;
  if (typeof step.maxLength === "number" && value.length > step.maxLength)
    return false;
  return true;
}

function validateContact(step: ContactStep, value: unknown) {
  if (isNil(value)) return !step.required;
  if (typeof value !== "object" || value === null) return false;
  const v = value as { name?: unknown; phone?: unknown };
  const nameOk = typeof v.name === "string" && v.name.trim().length >= 2;
  const phoneOk =
    typeof v.phone === "string" &&
    /^\+?\d{10,15}$/.test(v.phone.replace(/\s|\-/g, ""));
  if (step.required) return nameOk && phoneOk;
  return true;
}

export function isStepValid(step: QuizStep, value: unknown): boolean {
  switch (step.type) {
    case "single":
      return validateSingle(step, value);
    case "multiple":
      return validateMultiple(step, value);
    case "chips":
      return validateChips(step, value);
    case "slider":
      return validateSlider(step, value);
    case "number":
      return validateNumber(step, value);
    case "text":
      return validateText(step, value);
    case "contact":
      return validateContact(step, value);
    default:
      return true;
  }
}
