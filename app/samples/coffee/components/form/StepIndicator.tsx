import { cn } from "../../lib/utils";

type State = "on" | "past" | "next";

const tone: Record<State, string> = {
  on: "border-b border-fg text-fg",
  past: "text-fg",
  next: "",
};

type Props = {
  labels: readonly string[];
  step: number;
  format: (n: number, label: string) => string;
};

export function StepIndicator({ labels, step, format }: Props) {
  return (
    <ol className="mb-7.5 flex gap-4 font-en text-15 text-fg-2">
      {labels.map((label, i) => {
        const n = i + 1;
        const state: State = n === step ? "on" : n < step ? "past" : "next";
        return (
          <li
            key={label}
            className={cn(tone[state])}
            aria-current={state === "on" ? "step" : undefined}
          >
            {format(n, label)}
          </li>
        );
      })}
    </ol>
  );
}
