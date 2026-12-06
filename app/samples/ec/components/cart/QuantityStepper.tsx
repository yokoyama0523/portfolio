import { MinusIcon, PlusIcon } from "lucide-react";
import { PlainButton } from "../PlainButton";

type Props = {
  value: number;
  onDecrease: () => void;
  onIncrease: () => void;
  decreaseLabel: string;
  increaseLabel: string;
};

const step = "h-full w-8.5 justify-center";

export function QuantityStepper({
  value,
  onDecrease,
  onIncrease,
  decreaseLabel,
  increaseLabel,
}: Props) {
  return (
    <span className="inline-flex h-9 items-center border border-line align-middle">
      <PlainButton type="button" className={step} aria-label={decreaseLabel} onClick={onDecrease}>
        <MinusIcon className="size-3.5" strokeWidth={1.5} />
      </PlainButton>
      <span className="w-9 text-center text-13" aria-live="polite">
        {value}
      </span>
      <PlainButton type="button" className={step} aria-label={increaseLabel} onClick={onIncrease}>
        <PlusIcon className="size-3.5" strokeWidth={1.5} />
      </PlainButton>
    </span>
  );
}
