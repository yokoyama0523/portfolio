import { cn } from "../../lib/utils";

const sizes = { fact: "text-fact tracking-n1", recipe: "text-24" };

type Props = { value: string; label: string; size: keyof typeof sizes };

export function Stat({ value, label, size }: Props) {
  return (
    <div>
      <b className={cn("block font-en leading-cozy font-medium text-fg", sizes[size])}>{value}</b>
      {label}
    </div>
  );
}
