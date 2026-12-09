import { cn } from "../../lib/utils";

type Row = { term: string; detail: string };

type Props = { rows: readonly Row[]; columns?: 1 | 2; tone?: "ink" | "white" };

const lines = {
  ink: "border-rule",
  white: "border-white/20",
};

const terms = {
  ink: "text-mute",
  white: "text-on-dark-3",
};

export function SpecList({ rows, columns = 1, tone = "ink" }: Props) {
  return (
    <dl className={cn("grid gap-x-12", columns === 2 && "md:grid-cols-2")}>
      {rows.map((row) => (
        <div
          key={row.term}
          className={cn(
            "grid grid-cols-spec gap-x-6 border-t py-4 max-sm:grid-cols-1",
            lines[tone],
          )}
        >
          <dt className={cn("text-13 tracking-6", terms[tone])}>{row.term}</dt>
          <dd className="text-15 leading-relaxed tracking-4">{row.detail}</dd>
        </div>
      ))}
    </dl>
  );
}
