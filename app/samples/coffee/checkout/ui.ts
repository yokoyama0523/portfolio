import type { StepState } from "~/samples/shared/form/StepIndicator";
import type { FieldClasses } from "~/samples/shared/form/TextField";

export const fieldset = "mb-6.5";
export const legend = "mb-2.5 px-0.5 font-en text-20 font-medium";
export const hint = "mb-2.5 text-12 text-fg-2";
export const grid = "grid gap-x-4.5 gap-y-3.5 grid-cols-two max-sm:grid-cols-one";
export const wide = "col-start-1 col-end-3 max-sm:col-end-auto";
export const options = "grid gap-2.5";
export const option =
  "grid cursor-pointer grid-cols-option items-center gap-3 rounded-card border border-line bg-white px-3.5 py-3 has-checked:border-fg has-checked:shadow-picked";
export const nav = "flex justify-between gap-3 border-t border-line pt-5";

const button = "inline-block rounded-pill px-6.5 py-3.25 text-12 tracking-18";
export const primary = `${button} cursor-pointer bg-fg text-white disabled:cursor-not-allowed disabled:opacity-30`;
export const ghost = `${button} border border-fg text-fg`;
export const ghostButton = `${ghost} cursor-pointer`;
export const plainButton = "cursor-pointer px-1.5 py-px";

const box = "w-full rounded-input border border-line bg-white px-3 py-2.5 tracking-normal text-fg";
export const radio = `${box} accent-fg`;
export const control = `${box} mt-1.5 placeholder:text-placeholder bad:border-fg`;

export const label = "block text-11 tracking-14 text-fg-2";

export const field: FieldClasses = {
  label,
  required: "ml-1.5 text-10 text-fg not-italic",
  input: `${control} peer`,
  error: "mt-1 hidden text-11.5 text-fg peer-bad:block",
};

export const selectField = { label, select: control };

export const steps = "mb-7.5 flex gap-4 font-en text-15 text-fg-2";

export const step = (state: StepState) =>
  state === "on" ? "border-b border-fg text-fg" : state === "past" ? "text-fg" : undefined;
