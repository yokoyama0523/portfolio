import type { UIMatch } from "react-router";

export type ChromeHandle = { leading?: "prose" | "loose" };

export const pageLeading = (matches: UIMatch[]) =>
  (matches.at(-1)?.handle as ChromeHandle | undefined)?.leading ?? "prose";
