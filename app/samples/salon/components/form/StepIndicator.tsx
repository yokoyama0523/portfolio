import { cn } from "../../lib/utils";

type Props = {
  labels: readonly string[];
  step: number;
  format: (n: number, label: string) => string;
};

export function StepIndicator({ labels, step, format }: Props) {
  return (
    <ol className="mb-9 flex gap-4.5 font-en text-16 text-mute max-sm:gap-3 max-sm:text-14">
      {labels.map((label, i) => {
        const n = i + 1;
        return (
          <li
            key={label}
            aria-current={n === step ? "step" : undefined}
            className={cn(
              "border-b border-transparent pb-1.5",
              n <= step && "text-ink",
              n === step && "border-ink",
            )}
          >
            {format(n, label)}
          </li>
        );
      })}
    </ol>
  );
}
