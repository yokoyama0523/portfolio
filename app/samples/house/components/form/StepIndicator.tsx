import { cn } from "../../lib/utils";

type State = "on" | "past" | "next";

const dot: Record<State, string> = {
  on: "text-sumi before:border-wood before:bg-wood",
  past: "text-mute before:border-forest before:bg-forest",
  next: "text-mute before:border-line before:bg-white",
};

type Props = { labels: readonly string[]; step: number };

export function StepIndicator({ labels, step }: Props) {
  return (
    <ol className="relative mb-9 grid grid-cols-four before:absolute before:inset-x-0 before:top-1.75 before:h-px before:bg-line">
      {labels.map((label, i) => {
        const n = i + 1;
        const state: State = n === step ? "on" : n < step ? "past" : "next";
        return (
          <li
            key={label}
            aria-current={state === "on" ? "step" : undefined}
            className={cn(
              "relative pt-5.5 text-11 tracking-16 max-sm:text-10 before:absolute before:top-px before:left-0 before:size-3.75 before:rounded-circle before:border",
              dot[state],
            )}
          >
            {`${n}　${label}`}
          </li>
        );
      })}
    </ol>
  );
}
