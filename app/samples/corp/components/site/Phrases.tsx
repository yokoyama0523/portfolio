import { cn } from "../../lib/utils";

const lineDelays = ["delay-0", "delay-100", "delay-200", "delay-300"];

type Props = { lines: readonly (readonly string[])[]; rise?: boolean };

export function Phrases({ lines, rise = true }: Props) {
  return lines.map((phrases, i) => (
    <span key={phrases.join("")} className="block overflow-hidden pb-descend">
      <span
        className={cn(
          "block",
          rise && "mask-rise",
          rise && lineDelays[Math.min(i, lineDelays.length - 1)],
        )}
      >
        {phrases.map((phrase) => (
          <span key={phrase} className="inline-block">
            {phrase}
          </span>
        ))}
      </span>
    </span>
  ));
}
