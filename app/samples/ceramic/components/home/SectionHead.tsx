import { cn } from "../../lib/utils";
import { Reveal } from "../Reveal";
import { SectionTitle } from "./SectionTitle";

const textSize = { body: "", small: "mt-2.5 text-12" };

type Props = { title: string; text?: string; size?: keyof typeof textSize };

export function SectionHead({ title, text, size = "body" }: Props) {
  return (
    <Reveal className="mb-head flex items-end gap-10">
      <SectionTitle className="leading-relaxed tracking-20">{title}</SectionTitle>
      {text && <p className={cn("max-w-lede text-sumi-2", textSize[size])}>{text}</p>}
    </Reveal>
  );
}
