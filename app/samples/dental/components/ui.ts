import { cx } from "~/samples/shared/cx";

const button =
  "inline-flex items-center justify-center rounded-pill border border-ink font-got font-medium leading-snug tracking-10 whitespace-nowrap cursor-pointer transition-bg-color disabled:cursor-default disabled:opacity-40";

export const btn = ({ big = false, line = false } = {}) =>
  cx(
    button,
    big ? "min-h-15 px-12 text-15" : "min-h-12 px-7.5 text-14",
    line ? "bg-transparent text-ink hover:bg-mist" : "bg-ink text-white hover:bg-ink-hover",
  );

export const heading = "font-min font-semibold tracking-14 text-balance palt";

export const h1 = `${heading} text-h1 leading-normal`;
export const h2 = `${heading} text-h2 leading-relaxed`;
export const h3 = `${heading} text-18 leading-relaxed`;
export const prose = "text-15 leading-prose";

export const telNote = "block text-12 leading-normal text-ink-2";
export const telNumber = "font-min font-medium leading-tight tracking-8 whitespace-nowrap";

export const icon = "fill-none stroke-icon";

export const section = "mx-auto max-w-content px-gutter pt-37.5 max-md:pt-26";
export const secHead = "mb-12 max-w-lead max-md:mb-9";
export const secTitle = `${h2} mb-5.5`;
export const subNote = "block font-got text-12 font-normal leading-note tracking-10 text-ink-2";
export const pageHead = "mx-auto max-w-content px-gutter pt-6";
export const stamp = "tracking-4 text-ink-2 tabular-nums";
