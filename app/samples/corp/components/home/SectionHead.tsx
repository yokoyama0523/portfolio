import type { ReactNode } from "react";
import { cn } from "../../lib/utils";
import { SectionTitle } from "./SectionTitle";

const textSizes = {
  body: "mt-3.5",
  small: "mt-2 text-12.5",
};

type Props = {
  label: string;
  title: ReactNode;
  text?: string;
  textSize?: keyof typeof textSizes;
};

export function SectionHead({ label, title, text, textSize = "body" }: Props) {
  return (
    <div className="mb-head grid grid-cols-head gap-6 max-md:grid-cols-one max-md:gap-2">
      <div className="pt-label text-12 text-mute">{label}</div>
      <div>
        <SectionTitle>{title}</SectionTitle>
        {text && <p className={cn("max-w-lede text-mute", textSizes[textSize])}>{text}</p>}
      </div>
    </div>
  );
}
