import { cn } from "../../lib/utils";

type Props = {
  labels: readonly string[];
  step: number;
  format?: (n: number, label: string) => string;
};

const numbered = (n: number, label: string) => `${n}　${label}`;

export function StepIndicator({ labels, step, format = numbered }: Props) {
  return (
    <ol className="mt-2 mb-7 grid grid-cols-four text-11.5 text-mute max-md:text-10.5">
      {labels.map((label, i) => {
        const n = i + 1;
        return (
          <li
            key={label}
            className={cn(
              "border-t-2 pt-2.5",
              n <= step ? "border-ink" : "border-line",
              n === step && "font-medium text-ink",
            )}
            aria-current={n === step ? "step" : undefined}
          >
            {format(n, label)}
          </li>
        );
      })}
    </ol>
  );
}
