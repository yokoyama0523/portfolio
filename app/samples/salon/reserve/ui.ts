import { cx } from "~/samples/shared/cx";
import type { StepState } from "~/samples/shared/form/StepIndicator";
import type { FieldClasses } from "~/samples/shared/form/TextField";

export const fieldset = "mb-7.5";
export const legend = "mb-2.5 px-0.5 text-15 font-normal tracking-14";
export const hint = "mb-3 text-12 text-mute";
export const grid = "grid grid-cols-two gap-x-5 gap-y-4 max-sm:grid-cols-one";
export const wide = "col-start-1 col-end-3 max-sm:col-end-auto";
export const nav = "flex items-center justify-between gap-3 border-t border-soft-line pt-5.5";
export const uaButton = "cursor-pointer px-1.5 py-px";

const button = "inline-block cursor-pointer px-6.5 py-3.25 text-11.5 tracking-22";
export const primary = `${button} bg-ink text-paper disabled:cursor-not-allowed disabled:opacity-30`;
export const ghost = `${button} border border-ink text-ink`;

export const label = "block text-11 tracking-16 text-mute";
const control = "mt-1.5 w-full border-b border-ink py-2.5 text-ink placeholder:text-placeholder";
export const select = control;
export const textarea = `${control} min-h-22.5 resize-y`;

export const field: FieldClasses = {
  label,
  required: "ml-1.5 text-10 text-err not-italic",
  input: `${control} peer bad:border-err`,
  error: "mt-1 hidden text-11 text-err peer-bad:block",
};

export const selectField = { label, select };

export const steps = "mb-9 flex gap-4.5 font-en text-16 text-mute max-sm:gap-3 max-sm:text-14";

export const step = (state: StepState) =>
  cx("border-b pb-1.5", state === "on" ? "border-ink" : "border-transparent", state && "text-ink");
