import { cn } from "../../lib/utils";

type State = "on" | "past" | "next";

const dot: Record<State, string> = {
  on: "text-fg before:border-shu before:bg-shu",
  past: "text-fg-2 before:border-fg before:bg-fg",
  next: "text-fg-2 before:border-line before:bg-white",
};

type Props = {
  labels: readonly string[];
  step: number;
  format: (n: number, label: string) => string;
};

export function StepIndicator({ labels, step, format }: Props) {
  return (
    <ol className="relative mb-10 grid grid-cols-four before:absolute before:inset-x-0 before:top-1.75 before:h-px before:bg-line">
      {labels.map((label, i) => {
        const n = i + 1;
        const state: State = n === step ? "on" : n < step ? "past" : "next";
        return (
          <li
            key={label}
            aria-current={state === "on" ? "step" : undefined}
            className={cn(
              "relative pt-5.5 text-11 tracking-20 max-md:text-10 max-md:tracking-10 before:absolute before:top-px before:left-0 before:size-3.75 before:rounded-circle before:border",
              dot[state],
            )}
          >
            {format(n, label)}
          </li>
        );
      })}
    </ol>
  );
}
