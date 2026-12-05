import { cx } from "~/samples/shared/cx";

export const root = "min-h-screen bg-mist text-14 leading-cozy tracking-4";

const field =
  "rounded-box border border-line bg-paper text-ink focus:border-ink focus:shadow-focus focus:outline-none";
export const inputBase = `${field} px-2.5 placeholder:text-placeholder bad:not-focus:border-sun`;
export const input = `${inputBase} min-h-9.5`;
export const textareaBase = `${field} w-full resize-y px-2.5 py-2 placeholder:text-placeholder bad:not-focus:border-sun`;
export const textarea = `${textareaBase} min-h-22.5`;
export const select = `${field} min-h-9.5 cursor-pointer appearance-none pr-8.5 pl-2.5 select-chevron-3 disabled:cursor-default disabled:opacity-45`;

export const btn = ({ line = false, size = "min-h-10" } = {}) =>
  cx(
    "inline-flex cursor-pointer items-center justify-center rounded-pill border border-ink px-5 text-13 whitespace-nowrap transition-bg-color disabled:cursor-default disabled:opacity-40",
    size,
    line ? "bg-transparent text-ink hover:bg-mist" : "bg-ink text-white hover:bg-ink-hover",
  );

export const ghost = ({ danger = false } = {}) =>
  cx(
    "cursor-pointer rounded-pill border bg-paper px-3.5 py-1.25 text-13",
    danger
      ? "border-sun text-sun hover:bg-sun hover:text-white"
      : "border-line text-ink hover:border-sky",
  );

export const link = "cursor-pointer text-left text-ink underline underline-offset-4";

const frame = "mt-4 rounded-box border bg-paper";
const pad = "px-6 py-5 max-md:p-4";
export const panel = `${frame} border-line`;
export const padded = `${panel} ${pad}`;
export const alertPanel = `${frame} border-sun ${pad}`;
export const panelTitle = "mb-3 font-min text-16 leading-relaxed font-semibold tracking-10";
export const lead = "-mt-1 mb-3.5 text-13 text-ink-2";
export const statusText = "text-13 text-ink-2";
export const warn = "col-span-full min-h-warn text-12 text-sun";
export const toolbar = "flex flex-wrap items-center justify-between gap-3";
export const filters = `${padded} flex flex-wrap items-center gap-x-4 gap-y-3`;
export const choiceLabel = "inline-flex items-center gap-2";
export const choiceName = "text-12 whitespace-nowrap text-ink-2";
export const count = "ml-auto text-13 text-ink-2";
export const tableWrap = `${panel} overflow-x-auto`;
export const empty = "px-6 py-5 text-ink-2";
export const actions = "mt-4.5 flex flex-wrap gap-2";
export const block = "mt-6 border-t border-t-line pt-4.5";
export const row = "mt-2.5 flex flex-wrap items-center gap-2.5";
export const fields = "mb-3.5 grid grid-cols-3 gap-x-3 gap-y-2.5 max-md:grid-cols-pair";
export const fieldName = "mb-1 block text-12 text-ink-2";
export const wide = "col-span-full";

export const segment = "inline-flex min-w-0 overflow-hidden rounded-pill border border-line";
export const segmentButton = (pressed: boolean, first: boolean) =>
  cx(
    "cursor-pointer px-3.5 py-1.5 text-13",
    pressed ? "bg-ink text-white" : "bg-paper text-ink",
    !first && "border-l border-l-line",
  );

export const listTable = "w-full border-collapse max-md:min-w-0";
export const listHead = "max-md:hidden";
export const listHeadCell =
  "border-b border-b-line px-3.5 py-2.5 text-left text-12 font-medium text-ink-2";
export const listRow =
  "group/row max-md:grid max-md:grid-cols-row max-md:items-center max-md:gap-x-3 max-md:border-b max-md:border-b-line max-md:px-4 max-md:py-3 max-md:last:border-b-0";
export const listCell =
  "border-b border-b-line px-3.5 align-middle text-13 group-last/row:border-b-0 max-md:border-0 max-md:p-0";
export const underline = "underline underline-offset-4";

const pillStates: Record<string, string> = {
  arrived: "border-line bg-mist text-ink-2",
  cancelled: "border-sun text-sun",
  scheduled: "border-sky text-sat",
  draft: "border-line bg-mist text-ink-2",
};
export const pill = (state: string) =>
  cx(
    "inline-block rounded-pill border px-2.5 text-12 leading-note whitespace-nowrap",
    pillStates[state] ?? "border-ink",
  );

export const tag = (first = false) =>
  cx(
    "shrink-0 rounded-xs border bg-paper px-1.25 text-10 leading-relaxed",
    first ? "border-sun text-sun" : "border-line text-ink-2",
  );
