import { cx } from "~/samples/shared/cx";
import type { StepState } from "~/samples/shared/form/StepIndicator";

export const fieldset = "mb-7.5";
export const legend = "mb-2.5 px-0.5 font-jp text-17 font-bold";
export const hint = "mb-3 text-12.5 text-mute";
export const grid = "grid gap-x-5 gap-y-4 max-sm:grid-cols-one";
export const wide = "col-start-1 col-end-3 max-sm:col-end-auto";
export const options = "grid grid-cols-opts gap-2.5";
export const option =
  "relative block cursor-pointer border border-line bg-white px-3.5 py-3 has-checked:border-blue has-checked:shadow-picked has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-blue";
export const hidden = "absolute size-0 opacity-0";
export const nav = "flex items-center justify-between gap-3 border-t border-line pt-5.5";

const button = "inline-block px-6.5 py-3.25 text-13.5 tracking-4";
export const primary = `${button} cursor-pointer bg-blue font-bold text-white disabled:cursor-not-allowed disabled:opacity-35`;
export const ghost = `${button} border border-ink text-ink`;
export const ghostButton = `${ghost} cursor-pointer`;
export const plainButton = "cursor-pointer px-1.5 py-px";

export const label = "block text-12 tracking-8 text-mute";
export const required = "ml-1.5 text-11 text-err not-italic";
export const control =
  "mt-1.5 w-full border border-line bg-white px-3 py-2.75 tracking-normal text-ink placeholder:text-placeholder";
export const error = "mt-1 hidden text-12 text-err peer-bad:block";

export const steps =
  "relative mb-9 grid grid-cols-four before:absolute before:inset-x-0 before:top-1.75 before:h-px before:bg-line";

const dot: Record<NonNullable<StepState> | "next", string> = {
  on: "font-bold text-blue before:border-blue before:bg-blue",
  past: "text-mute before:border-ink before:bg-ink",
  next: "text-mute before:border-line before:bg-white",
};

export const step = (state: StepState) =>
  cx(
    "relative pt-5.5 text-11.5 tracking-10 max-sm:text-10 before:absolute before:top-px before:left-0 before:size-3.75 before:rounded-circle before:border",
    dot[state ?? "next"],
  );

export const picked = "border-blue bg-blue text-white";
