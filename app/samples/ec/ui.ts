import type { FieldClasses } from "~/samples/shared/form/TextField";

export const wrap = "mx-auto max-w-wrap px-gut";
export const hidden = "absolute size-px overflow-hidden whitespace-nowrap clip-hidden";
export const note = "text-12 text-mute";
export const alert = "text-12 text-sale";
export const small = "text-11.5 text-mute";
export const lineLink = "border-b border-ink";
export const softLink = "border-b border-line";
export const title = "mt-4.5 mb-1.5 text-ttl font-medium tracking-4";
export const empty = "py-15 text-center text-mute";
export const sec = "py-sec";
export const secHead = "mb-5.5 flex items-baseline justify-between";
export const smallTitle = "text-16 font-medium";
export const secTitle = `${smallTitle} tracking-6`;
export const icon = "size-5.5";
export const logo =
  "-mr-logo font-display text-24 leading-none font-medium tracking-20 opsz-28 max-md:-mr-logo-md max-md:text-19 max-md:tracking-22";
export const reveal = "motion-safe:scroll-driven:view-in";
export const revealChildren = "*:motion-safe:scroll-driven:view-in";
export const grid = `grid grid-cols-four gap-x-5 gap-y-12 stagger-4 ${revealChildren} max-md:grid-cols-two max-md:gap-x-3 max-md:gap-y-8`;

type Tone = "ink" | "w" | "g";
type Size = "md" | "sm";

const tones: Record<Tone, string> = {
  ink: "border-ink bg-ink text-w hover:border-asagi hover:bg-asagi disabled:hover:border-ink disabled:hover:bg-ink",
  w: "border-ink bg-w text-ink hover:border-asagi disabled:hover:border-ink",
  g: "border-line text-ink",
};

const sizes: Record<Size, string> = {
  md: "min-h-13 px-8",
  sm: "min-h-9.5 px-4",
};

export const btn = (tone: Tone = "ink", size: Size = "md", display = "inline-flex") =>
  `${display} items-center justify-center gap-2.5 border text-center text-12.5 font-normal tracking-14 transition-button duration-400 ease-out-lux disabled:cursor-not-allowed disabled:opacity-35 ${sizes[size]} ${tones[tone]}`;

export const fields = "grid grid-cols-two gap-x-4.5 gap-y-3.5 max-md:grid-cols-one";
export const wide = "col-span-full";
export const label = "block text-12 text-mute";
export const required = "ml-1.5 text-11 text-sale not-italic";
export const control =
  "mt-1.5 w-full border border-line bg-w px-3 py-2.75 text-14 placeholder:text-placeholder bad:border-sale";
export const error = "mt-1 hidden text-11.5 text-sale peer-bad:block";

export const field: FieldClasses = { label, required, input: `${control} peer`, error };
export const selectField = { label, select: control };

export const options = "grid grid-cols-options gap-2.5";
export const option =
  "relative block cursor-pointer border border-line bg-w px-3.5 py-3 input-checked:border-ink input-checked:shadow-picked input-focus:outline-2 input-focus:outline-offset-2 input-focus:outline-ink";
export const optionInput = "absolute size-0 opacity-0";
export const optionTitle = "block font-medium";
export const optionNote = "block text-11.5 text-mute";

export const table = "w-full text-12.5";
export const cell = "border-b border-line p-2.5 text-left align-middle";
export const head =
  "border-b border-ink p-2.5 text-left align-middle text-11.5 font-normal text-mute";
