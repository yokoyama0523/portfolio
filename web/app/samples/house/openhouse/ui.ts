import type { StepState } from "~/samples/shared/form/StepIndicator";
import type { FieldClasses } from "~/samples/shared/form/TextField";

export const fieldset = "mb-7.5";
export const legend = "mb-2.5 px-0.5 font-min text-20 tracking-8";
export const hint = "mb-3 text-12 text-mute";
export const grid = "grid grid-cols-two gap-x-5 gap-y-4 max-sm:grid-cols-one";
export const wide = "col-start-1 col-end-3 max-sm:col-end-auto";
export const options = "flex flex-wrap gap-2.5";
export const hidden = "absolute size-0 opacity-0";
export const nav = "flex items-center justify-between gap-3 border-t border-line pt-5.5";

const button = "inline-block cursor-pointer px-6.5 py-3.25 text-12 tracking-20";
export const primary = `${button} bg-sumi text-white disabled:cursor-not-allowed disabled:opacity-30`;
export const ghost = `${button} border border-sumi text-sumi`;

export const label = "block text-11 tracking-16 text-mute";
const control =
  "mt-1.5 w-full border-b border-sumi py-2.5 tracking-normal placeholder:text-placeholder";
export const select = control;
export const textarea = `${control} min-h-22.5 resize-y`;

export const field: FieldClasses = {
  label,
  required: "ml-1.5 text-10 text-err not-italic",
  input: `${control} peer bad:border-err`,
  error: "mt-1 hidden text-11 text-err peer-bad:block",
};

export const selectField = { label, select };

export const steps =
  "relative mb-9 grid grid-cols-four before:absolute before:inset-x-0 before:top-1.75 before:h-px before:bg-line";

const dot: Record<NonNullable<StepState> | "next", string> = {
  on: "text-sumi before:border-wood before:bg-wood",
  past: "text-mute before:border-forest before:bg-forest",
  next: "text-mute before:border-line before:bg-white",
};

export const step = (state: StepState) =>
  `relative pt-5.5 text-11 tracking-16 max-sm:text-10 before:absolute before:top-px before:left-0 before:size-3.75 before:rounded-circle before:border ${dot[state ?? "next"]}`;
