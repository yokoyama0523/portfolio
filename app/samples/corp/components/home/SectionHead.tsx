import { cn } from "../../lib/utils";
import { Reveal } from "../Reveal";
import { SectionTitle } from "./SectionTitle";

const textSizes = {
  body: "mt-3.5",
  small: "mt-2 text-12.5",
};

type Props = {
  label: string;
  title: string | readonly string[];
  text?: string;
  textSize?: keyof typeof textSizes;
};

export function SectionHead({ label, title, text, textSize = "body" }: Props) {
  return (
    <Reveal className="mb-head grid grid-cols-head gap-6 max-md:grid-cols-one max-md:gap-2">
      <div className="flex items-center gap-3 self-start pt-label text-12 text-mute">
        <span aria-hidden="true" className="h-px w-6 bg-blue draw-in" />
        <span className="rise-in delay-150">{label}</span>
      </div>
      <div>
        <SectionTitle lines={title} />
        {text && (
          <p className={cn("max-w-lede text-mute rise-in delay-400", textSizes[textSize])}>
            {text}
          </p>
        )}
      </div>
    </Reveal>
  );
}
