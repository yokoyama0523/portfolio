import { cx } from "~/samples/shared/cx";
import type { StepState } from "~/samples/shared/form/StepIndicator";
import type { FieldClasses } from "~/samples/shared/form/TextField";

export const fieldset = "mb-8";
export const legend = "mb-3 px-0.5 font-min text-18 tracking-20";
export const hint = "mb-3 text-12 text-fg-2";
export const grid = "grid gap-x-5.5 gap-y-4.5";
export const wide = "col-start-1 col-end-3";
export const options = "flex flex-wrap gap-2.5";
export const hidden = "absolute size-0 opacity-0";
export const option =
  "relative cursor-pointer border border-line bg-white px-4 py-2.5 text-13 has-checked:border-fg has-checked:bg-fg has-checked:text-white";
export const nav = "flex items-center justify-between gap-3 border-t border-line pt-5.5";

const button = "inline-block cursor-pointer px-7.5 py-3.5 text-12 tracking-30";
export const primary = `${button} bg-fg text-white disabled:cursor-not-allowed disabled:opacity-30`;
export const ghost = `${button} border border-fg text-fg`;

export const label = "block text-11 tracking-20 text-fg-2";
export const required = "ml-1.5 text-10 text-shu not-italic";
export const control =
  "mt-1.5 w-full border-b border-fg py-2.5 tracking-6 text-fg placeholder:text-placeholder";
export const textarea = `${control} min-h-22.5 resize-y`;

export const field: FieldClasses = {
  label,
  required,
  input: `${control} peer bad:border-shu`,
  error: "mt-1 hidden text-11 text-shu peer-bad:block",
};

export const selectField = { label, select: control };

export const steps =
  "relative mb-10 grid grid-cols-four before:absolute before:inset-x-0 before:top-1.75 before:h-px before:bg-line";

const dot: Record<NonNullable<StepState> | "next", string> = {
  on: "text-fg before:border-shu before:bg-shu",
  past: "text-fg-2 before:border-fg before:bg-fg",
  next: "text-fg-2 before:border-line before:bg-white",
};

export const step = (state: StepState) =>
  cx(
    "relative pt-5.5 text-11 tracking-20 max-md:text-10 max-md:tracking-10 before:absolute before:top-px before:left-0 before:size-3.75 before:rounded-circle before:border",
    dot[state ?? "next"],
  );
