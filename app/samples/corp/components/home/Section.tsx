import type { ReactNode } from "react";
import { cn } from "../../lib/utils";

const tones = {
  plain: "",
  steel: "bg-steel",
  ink: "bg-ink text-white",
};

type Props = { id: string; tone?: keyof typeof tones; children: ReactNode };

export function Section({ id, tone = "plain", children }: Props) {
  return (
    <section
      id={id}
      data-surface={tone === "ink" ? "dark" : undefined}
      className={cn("px-gut py-sec", tones[tone])}
    >
      {children}
    </section>
  );
}
