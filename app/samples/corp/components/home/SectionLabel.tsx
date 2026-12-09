import { cn } from "../../lib/utils";

const tones = {
  light: "text-mute",
  dark: "text-on-dark-4",
};

type Props = { tone?: keyof typeof tones; children: string };

export function SectionLabel({ tone = "light", children }: Props) {
  return (
    <div className={cn("flex items-center gap-3 self-start pt-label text-12", tones[tone])}>
      <span aria-hidden="true" className="h-px w-6 bg-blue draw-in" />
      <span className="rise-in delay-150">{children}</span>
    </div>
  );
}
