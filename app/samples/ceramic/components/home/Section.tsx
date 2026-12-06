import type { ReactNode } from "react";
import { cn } from "../../lib/utils";

const tones = { plain: "", ash: "bg-ash", dark: "bg-sumi text-ash" };

type Props = { id: string; tone?: keyof typeof tones; children: ReactNode };

export function Section({ id, tone = "plain", children }: Props) {
  return (
    <section id={id} className={cn("px-gut py-sec", tones[tone])}>
      {children}
    </section>
  );
}
