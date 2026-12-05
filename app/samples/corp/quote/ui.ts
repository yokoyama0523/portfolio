import { cx } from "~/samples/shared/cx";
import type { StepState } from "~/samples/shared/form/StepIndicator";

export const fieldset = "mb-7";
export const legend = "mb-2.5 px-0.5 font-min text-17 tracking-6";
export const hint = "mb-3 text-12 text-mute";
export const hidden = "absolute size-0 opacity-0";
export const options = "flex flex-wrap gap-2.5";
export const option =
  "relative cursor-pointer border border-line bg-white px-3.5 py-2.25 text-13 has-checked:border-ink has-checked:bg-ink has-checked:text-white";
export const nav = "flex items-center justify-between gap-3 border-t border-line pt-5.5";
export const plainButton = "cursor-pointer px-1.5 py-px";

const button = "inline-block px-6.5 py-3.25 text-13 tracking-12";
export const primary = `${button} cursor-pointer bg-ink text-white disabled:cursor-not-allowed disabled:opacity-35`;
export const ghost = `${button} border border-ink text-ink`;
export const ghostButton = `${ghost} cursor-pointer`;

export const label = "block text-11 tracking-14 text-mute";
export const required = "ml-1.5 text-10 text-err not-italic";
const box =
  "w-full border border-line bg-white tracking-normal text-ink placeholder:text-placeholder";
export const control = `${box} mt-1.5 px-3 py-2.5`;
export const cellControl = `${box} px-2 py-1.75`;
export const error = "mt-1 hidden text-12 text-err peer-bad:block";

export const steps =
  "relative mb-8.5 grid grid-cols-three before:absolute before:inset-x-0 before:top-1.75 before:h-px before:bg-line";

const dot: Record<NonNullable<StepState> | "next", string> = {
  on: "font-medium text-ink before:border-blue before:bg-blue",
  past: "text-mute before:border-ink before:bg-ink",
  next: "text-mute before:border-line before:bg-white",
};

export const step = (state: StepState) =>
  cx(
    "relative pt-5.5 text-11 tracking-14 before:absolute before:top-px before:left-0 before:size-3.75 before:rounded-circle before:border",
    dot[state ?? "next"],
  );
