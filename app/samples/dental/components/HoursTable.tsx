import { hours } from "../content/clinic";
import { cn } from "../lib/utils";
import { useHours } from "../store/hours";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";

type Props = { caption?: string; className?: string; headClassName?: string };

export function HoursTable({ caption, className = "text-14", headClassName }: Props) {
  const { rows } = useHours();
  return (
    <div className="border-b border-line">
      <Table className={cn("text-center leading-relaxed tabular-nums", className)}>
        {caption && (
          <TableCaption className="mt-0 mb-2.5 caption-top text-left font-min text-16 leading-normal font-semibold tracking-14 text-ink normal-nums">
            {caption}
          </TableCaption>
        )}
        <TableHeader>
          <TableRow className="border-line hover:bg-transparent">
            <TableCell className="p-px" />
            {hours.days.map((day) => (
              <TableHead
                key={day}
                scope="col"
                className={cn("h-auto px-0 pb-2.5 text-center text-ink", headClassName)}
              >
                {day}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row) => (
            <TableRow key={row.part} className="border-line hover:bg-transparent">
              <TableHead scope="row" className="h-auto px-0 py-3.5 pr-2 font-normal text-ink">
                {row.time}
              </TableHead>
              {row.marks.map((mark, i) => (
                <TableCell
                  key={hours.days[i]}
                  className={cn("p-px", mark === "closed" && "text-ink-2")}
                >
                  <span aria-hidden="true">{hours.symbols[mark]}</span>
                  <span className="sr-only">{hours.labels[mark]}</span>
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
