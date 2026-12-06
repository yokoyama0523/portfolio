import type { UIMatch } from "react-router";

export type ChromeHandle = { credit?: false };

export const showsCredit = (matches: UIMatch[]) =>
  !matches.some((match) => (match.handle as ChromeHandle | undefined)?.credit === false);
