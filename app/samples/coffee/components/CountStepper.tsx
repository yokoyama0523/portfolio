import { cn } from "../lib/utils";
import { Button } from "./ui/button";

const sizes = {
  drawer: { box: "", button: "size-7.5", count: "min-w-6" },
  side: { box: "mt-1", button: "size-6.5", count: "min-w-5 text-12" },
};

type Props = {
  count: number;
  size: keyof typeof sizes;
  labels: { decrease: string; increase: string };
  onChange: (delta: number) => void;
};

export function CountStepper({ count, size, labels, onChange }: Props) {
  const steps = [
    { delta: -1, label: labels.decrease, sign: "−" },
    { delta: 1, label: labels.increase, sign: "＋" },
  ];
  const [decrease, increase] = steps.map((step) => (
    <Button
      key={step.delta}
      type="button"
      variant="ghost"
      className={cn(
        "h-auto rounded-pill p-0 font-normal text-fg hover:bg-transparent hover:text-fg",
        sizes[size].button,
      )}
      aria-label={step.label}
      onClick={() => onChange(step.delta)}
    >
      {step.sign}
    </Button>
  ));
  return (
    <div
      className={cn("inline-flex items-center rounded-pill border border-line", sizes[size].box)}
    >
      {decrease}
      <span className={cn("text-center", sizes[size].count)}>{count}</span>
      {increase}
    </div>
  );
}
