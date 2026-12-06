import type { UIMatch } from "react-router";

export type ChromeHandle = { text?: "home" | "form" };

export const pageText = (matches: UIMatch[]) =>
  (matches.at(-1)?.handle as ChromeHandle | undefined)?.text;
