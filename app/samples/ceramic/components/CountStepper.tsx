import { cn } from "../lib/utils";
import { Button } from "./ui/button";

const size = {
  drawer: { box: "mt-1.5 border-line-strong", button: "size-7", count: "min-w-5.5" },
  side: { box: "mt-1 border-line", button: "size-6", count: "min-w-5" },
};

type Props = {
  count: number;
  scale: keyof typeof size;
  labels: { decrease: string; increase: string };
  canIncrease?: boolean;
  onChange: (delta: number) => void;
};

export function CountStepper({ count, scale, labels, canIncrease = true, onChange }: Props) {
  const button =
    "h-auto rounded-none p-0 text-13 font-light text-sumi hover:bg-transparent hover:text-sumi disabled:opacity-30";
  return (
    <div className={cn("inline-flex items-center border", size[scale].box)}>
      <Button
        type="button"
        variant="ghost"
        className={cn(button, size[scale].button)}
        aria-label={labels.decrease}
        onClick={() => onChange(-1)}
      >
        −
      </Button>
      <span className={cn("text-center text-12", size[scale].count)}>{count}</span>
      <Button
        type="button"
        variant="ghost"
        className={cn(button, size[scale].button)}
        aria-label={labels.increase}
        disabled={!canIncrease}
        onClick={() => onChange(1)}
      >
        ＋
      </Button>
    </div>
  );
}
