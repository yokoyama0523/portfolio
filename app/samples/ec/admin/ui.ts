export const card = "rounded-card border border-line bg-w";
export const cardHead = "flex items-center justify-between gap-4 border-b border-line px-5 py-3.5";
export const cardTitle = "text-13 font-medium";
export const cardBody = "px-5 py-4";
export const eyebrow = "font-en text-10 tracking-20 text-mute uppercase";
export const num = "font-en tabular-nums";
export const big = "font-en text-24 font-light tracking-n1 tabular-nums max-md:text-19";
export const mute = "text-11.5 text-mute";

export const tableWrap = "relative overflow-x-auto";
export const tableBase = "w-full border-collapse text-12.5";
export const th =
  "border-b border-line bg-admin-head px-4 py-2.5 text-left text-11 font-normal whitespace-nowrap text-mute";
export const thRight = `${th} text-right`;
export const td = "border-b border-line px-4 py-3 align-middle";
export const tdRight = `${td} text-right font-en whitespace-nowrap tabular-nums`;
export const row = "relative transition-colors duration-200 hover:bg-admin-row";
export const rowLink =
  "text-left font-en font-medium tracking-2 whitespace-nowrap after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-ink";
export const above = "relative z-1";

export const control =
  "h-9 rounded-tab border border-line bg-w px-3 text-12.5 transition-colors placeholder:text-placeholder hover:border-mute focus:border-ink focus:outline-none";
export const selectControl = `${control} appearance-none pr-8 select-arrow`;
export const smallControl =
  "h-8 w-14 rounded-tab border border-line bg-w px-2 text-center font-en text-12.5 tabular-nums no-spin transition-colors hover:border-mute focus:border-ink focus:outline-none";
export const check = "size-3.5 cursor-pointer accent-ink";

const buttonBase =
  "inline-flex h-9 items-center justify-center gap-2 rounded-tab border px-4 text-12.5 whitespace-nowrap transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-40";
export const primary = `${buttonBase} border-ink bg-ink text-w hover:bg-body-soft`;
export const secondary = `${buttonBase} border-line bg-w text-ink hover:border-mute`;
export const quiet =
  "inline-flex items-center gap-1 text-12 text-mute transition-colors duration-200 hover:text-ink";

export const tabs = "flex gap-6 overflow-x-auto border-b border-line scrollbar-none";
export const tab =
  "-mb-px flex shrink-0 items-center gap-2 border-b border-transparent pt-1 pb-3 text-12.5 text-mute transition-colors duration-200 hover:text-ink aria-selected:border-ink aria-selected:text-ink";
export const tabCount = "font-en text-10.5 text-mute tabular-nums";

export const toolbar = "flex flex-wrap items-center gap-2 py-3.5";
export const thumb = "aspect-3/4 bg-stone object-cover";
export const avatar =
  "grid size-avatar shrink-0 place-items-center rounded-circle bg-admin-bg text-11.5 text-body-soft not-italic";
export const empty = "px-5 py-14 text-center text-12.5 text-mute";
