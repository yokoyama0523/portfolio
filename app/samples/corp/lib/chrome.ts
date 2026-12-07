import type { UIMatch } from "react-router";

export type ChromeHandle = { text?: "home" | "form"; admin?: true };

const handleOf = (matches: UIMatch[]) => matches.at(-1)?.handle as ChromeHandle | undefined;

export const pageText = (matches: UIMatch[]) => handleOf(matches)?.text;

export const isAdminPage = (matches: UIMatch[]) => handleOf(matches)?.admin === true;
