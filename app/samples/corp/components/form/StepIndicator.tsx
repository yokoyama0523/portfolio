import { cn } from "../../lib/utils";

type State = "on" | "past" | "next";

const tone: Record<State, string> = {
  on: "font-medium text-ink before:border-blue before:bg-blue",
  past: "text-mute before:border-ink before:bg-ink",
  next: "text-mute before:border-line before:bg-white",
};

type Props = {
  labels: readonly string[];
  step: number;
  format: (n: number, label: string) => string;
};

export function StepIndicator({ labels, step, format }: Props) {
  return (
    <ol className="relative mb-8.5 grid grid-cols-three before:absolute before:inset-x-0 before:top-1.75 before:h-px before:bg-line">
      {labels.map((label, i) => {
        const n = i + 1;
        const state: State = n === step ? "on" : n < step ? "past" : "next";
        return (
          <li
            key={label}
            className={cn(
              "relative pt-5.5 text-11 tracking-14 before:absolute before:top-px before:left-0 before:size-3.75 before:rounded-circle before:border",
              tone[state],
            )}
            aria-current={state === "on" ? "step" : undefined}
          >
            {format(n, label)}
          </li>
        );
      })}
    </ol>
  );
}
