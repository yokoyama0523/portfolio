import type { StepState } from "~/samples/shared/form/StepIndicator";
import { btn } from "../ui";

export const fieldset = "mb-7";
export const legend = "mb-3 text-15 font-medium";
export const nav = "flex justify-between gap-3 border-t border-line pt-5";
export const back = btn("g");
export const next = btn();
export const agree = "my-3.5 flex items-start gap-2 text-12.5";
export const agreeInput = "mt-1 mr-0.75 mb-0.75 ml-1 accent-ink";
export const steps = "mt-2 mb-7 grid grid-cols-four text-11.5 text-mute max-md:text-10.5";
export const step = (state: StepState) =>
  state === "on"
    ? "border-t-2 border-ink pt-2.5 font-medium text-ink"
    : `border-t-2 pt-2.5 ${state ? "border-ink" : "border-line"}`;
