import type { FieldClasses } from "~/samples/shared/form/TextField";

export const fieldset = "mb-12 min-w-0";
export const legend = "mb-4 font-min text-20 leading-relaxed font-semibold tracking-12";
export const hintText = "text-13 leading-note text-ink-2";
export const hint = `${hintText} -mt-1.5 mb-4.5`;
export const nav = "flex items-center justify-between gap-4 border-t border-t-line pt-7";
export const navButton = "max-sm:px-5";

export const form = "grid grid-cols-2 gap-x-6 gap-y-5 max-sm:grid-cols-1";
export const label = "mb-1.5 block text-13 leading-relaxed font-medium";
export const required =
  "ml-2 rounded-xs bg-ink px-1.75 py-px text-11 tracking-8 text-white not-italic";
const control =
  "w-full rounded-box border border-line bg-paper font-got text-16 leading-relaxed font-normal tracking-normal text-ink placeholder:text-placeholder focus:border-ink focus:shadow-focus focus:outline-none";
export const input = `${control} peer min-h-12.5 px-3.5 bad:not-focus:border-sun`;
export const select = `${control} min-h-12.5 cursor-pointer appearance-none pr-10 pl-3.5 select-chevron-4`;
export const textarea = `${control} min-h-32 resize-y px-3.5 py-3`;
export const errorText = "mt-1.5 text-12 leading-relaxed text-sun";
export const error = `${errorText} hidden peer-bad:block`;

export const field: FieldClasses = { label, required, input, error };
