import { cn } from "../../lib/utils";

const lineDelays = ["delay-100", "delay-200", "delay-300"];

export function SectionTitle({ lines }: { lines: string | readonly string[] }) {
  const list = typeof lines === "string" ? [lines] : lines;
  return (
    <h2 className="font-min text-h2 leading-normal font-bold tracking-6">
      {list.map((line, i) => (
        <span key={line} className="block overflow-hidden">
          <span className={cn("mask-rise", lineDelays[Math.min(i, lineDelays.length - 1)])}>
            {line}
          </span>
        </span>
      ))}
    </h2>
  );
}
