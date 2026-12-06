import { PlusIcon } from "lucide-react";
import { Button } from "../../components/ui/button";
import { Card } from "../../components/ui/card";
import { adminPage } from "../../content/admin";
import { cn } from "../../lib/utils";
import type { Slot } from "../useAdminScreen";
import { Appointment } from "./Appointment";
import type { Day } from "./buildDay";

const text = adminPage.day;

const columns = [
  "grid-cols-day-1",
  "grid-cols-day-2",
  "grid-cols-day-3",
  "grid-cols-day-4",
  "grid-cols-day-5",
];

const cell = (row: number, column: number, span = 1) =>
  `row-start-${row} row-span-${span} col-start-${column}`;

type Props = { day: Day; onOpen: (id: string) => void; onNew: (slot: Slot) => void };

export function Schedule({ day, onOpen, onNew }: Props) {
  const grid = cn("grid", columns[day.chairs.length - 1] ?? columns[2]);
  return (
    <Card className="overflow-x-auto py-0 shadow-none">
      <div className="min-w-160">
        <div className={cn(grid, "border-b")}>
          {day.chairs.map((chair) => (
            <div
              key={chair}
              className={cn("border-l p-2 text-center text-13 font-medium", cell(1, chair + 1))}
            >
              {adminPage.chair(chair)}
            </div>
          ))}
        </div>
        {day.segments.map((segment, s) => (
          <div key={segment[0]}>
            {s > 0 && <div className="hatch h-4.5" />}
            <div className={cn(grid, "auto-rows-slot")}>
              {segment.map((time, i) => (
                <div
                  key={time}
                  className={cn(
                    "flex items-center justify-end border-t pr-2.5 text-right text-xs text-muted-foreground tabular-nums",
                    cell(i + 1, 1),
                  )}
                >
                  {time}
                </div>
              ))}
              {segment.flatMap((time, i) =>
                day.chairs
                  .filter((chair) => day.isFree(time, chair))
                  .map((chair) => (
                    <Button
                      key={`${time}-${chair}`}
                      variant="ghost"
                      className={cn(
                        "group/cell h-auto rounded-none border-t border-l p-0 text-muted-foreground hover:bg-cell",
                        cell(i + 1, chair + 1),
                      )}
                      aria-label={text.emptyCell(time, chair)}
                      onClick={() => onNew({ date: day.day, time, chair })}
                    >
                      <PlusIcon className="opacity-0 group-hover/cell:opacity-100 group-focus-visible/cell:opacity-100" />
                    </Button>
                  )),
              )}
              {day.placed
                .filter((r) => segment.includes(day.slotOf(r.time) ?? ""))
                .map((r) => {
                  const row = segment.indexOf(day.slotOf(r.time) ?? "");
                  const span = Math.min(
                    Math.max(1, Math.ceil(r.minutes / day.step)),
                    segment.length - row,
                  );
                  return (
                    <div
                      key={r.id}
                      className={cn(
                        "relative z-1 min-w-0 border-t border-l p-0.75",
                        cell(row + 1, r.chair + 1, span),
                      )}
                    >
                      <Appointment reservation={r} onOpen={onOpen} />
                    </div>
                  );
                })}
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
