import type { ReactNode } from "react";
import { Label } from "../components/ui/label";

export function ChoiceChip({ htmlFor, children }: { htmlFor: string; children: ReactNode }) {
  return (
    <Label
      htmlFor={htmlFor}
      className="relative cursor-pointer border border-line bg-white px-3.5 py-2.25 text-13 leading-body font-normal has-aria-checked:border-ink has-aria-checked:bg-ink has-aria-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-blue"
    >
      {children}
    </Label>
  );
}
