import type { StepState } from "~/samples/shared/form/StepIndicator";
import type { FieldClasses } from "~/samples/shared/form/TextField";

export const fieldset = "mb-6.5";
export const legend = "mb-2.5 px-0.5 font-min text-18 tracking-20";
export const hint = "mb-2.5 text-11.5 text-sumi-2";
export const grid = "grid grid-cols-two gap-x-4.5 gap-y-3.5 max-sm:grid-cols-one";
export const wide = "col-start-1 col-end-3 max-sm:col-end-auto";
export const options = "grid gap-2.5";
export const option =
  "grid cursor-pointer grid-cols-option items-center gap-3 border border-line bg-ash px-3.5 py-3 has-checked:border-sumi has-checked:shadow-picked";
export const optionTitle = "block font-min font-normal tracking-10";
export const optionNote = "text-11 text-sumi-2";
export const nav = "flex justify-between gap-3 border-t border-line pt-5";

const button = "inline-block px-7 py-3.25 text-11.5 tracking-24";
export const primary = `${button} cursor-pointer bg-sumi text-ash disabled:cursor-not-allowed disabled:opacity-30`;
export const ghost = `${button} border border-sumi text-sumi`;
export const ghostButton = `${ghost} cursor-pointer`;

const box = "border-b border-sumi bg-transparent py-2.25 tracking-normal text-sumi";
export const radio = `${box} w-auto accent-sumi`;
export const control = `${box} mt-1.5 w-full placeholder:text-placeholder bad:border-err`;

export const label = "block text-11 tracking-18 text-sumi-2";

export const field: FieldClasses = {
  label,
  required: "ml-1.5 text-10 text-err not-italic",
  input: `${control} peer`,
  error: "mt-1 hidden text-11 text-err peer-bad:block",
};

export const selectField = { label, select: control };

export const steps = "mb-7.5 flex gap-4.5 font-min text-14 tracking-14 text-sumi-2";

export const step = (state: StepState) =>
  state === "on" ? "border-b border-sumi text-sumi" : state === "past" ? "text-sumi" : undefined;
