import { readoutOf } from "../lib/readout";
import { cn } from "../lib/utils";

const timing = {
  load: [
    "motion-safe:animate-roll lag-1600 animation-duration-1100",
    "motion-safe:animate-roll lag-1650 animation-duration-1350",
    "motion-safe:animate-roll lag-1700 animation-duration-1650",
    "motion-safe:animate-roll lag-1750 animation-duration-2050",
  ],
  seen: [
    "roll-in delay-200 duration-1000",
    "roll-in delay-250 duration-1300",
    "roll-in delay-300 duration-1600",
    "roll-in delay-350 duration-2000",
  ],
};

const LAST = 3;

type Props = { value: string; play: keyof typeof timing };

export function Readout({ value, play }: Props) {
  return readoutOf(value).map((part) =>
    part.column === null ? (
      <span key={part.key}>{part.char}</span>
    ) : (
      <span key={part.key} className="relative inline-block clip-box">
        <span className="text-transparent">{part.char}</span>
        <span
          aria-hidden="true"
          data-seq={part.seq}
          className={cn(
            "absolute inset-x-0 bottom-0 text-center roll-strip",
            timing[play][Math.min(part.column, LAST)],
          )}
        />
      </span>
    ),
  );
}
