import { cn } from "../../lib/utils";

const lineDelays = ["delay-100", "delay-200", "delay-300"];

type Line = string | readonly string[];

export function SectionTitle({ lines }: { lines: string | readonly Line[] }) {
  const list = typeof lines === "string" ? [lines] : lines;
  return (
    <h2 className="font-min text-h2 leading-normal font-bold tracking-6">
      {list.map((line, i) => {
        const phrases = typeof line === "string" ? [line] : line;
        return (
          <span key={phrases.join("")} className="block overflow-hidden">
            <span className={cn("mask-rise", lineDelays[Math.min(i, lineDelays.length - 1)])}>
              {phrases.map((phrase) => (
                <span key={phrase} className="inline-block">
                  {phrase}
                </span>
              ))}
            </span>
          </span>
        );
      })}
    </h2>
  );
}
