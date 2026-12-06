import { Button } from "../../components/ui/button";
import { adminPage } from "../../content/admin";
import { cn } from "../../lib/utils";
import { type Reservation, toMinutes, toTime } from "../../store/clinic";
import { MiniTag } from "../common/MiniTag";

type Props = { reservation: Reservation; onOpen: (id: string) => void };

export function Appointment({ reservation: r, onOpen }: Props) {
  const end = toTime(toMinutes(r.time) + r.minutes);
  const arrived = r.status === "arrived";
  return (
    <Button
      variant="ghost"
      className={cn(
        "size-full flex-col items-stretch justify-start gap-0.75 overflow-hidden rounded-sm border-l-3 px-2 py-1.25 text-left text-xs leading-normal font-normal whitespace-nowrap",
        arrived
          ? "border-l-ink-2 bg-appt-done text-ink-2 hover:bg-appt-done hover:text-ink-2"
          : "border-l-ink bg-appt text-ink hover:bg-appt-hover hover:text-ink",
      )}
      onClick={() => onOpen(r.id)}
    >
      <span className="flex min-w-0 items-center gap-1.5">
        <span className="shrink-0 text-ink-2 tabular-nums">
          {r.time}〜{end}
        </span>
        <b className="truncate text-13">{r.name}</b>
      </span>
      <span className="flex min-w-0 items-center gap-1.5">
        {r.kind === "初診" && <MiniTag alert>{r.kind}</MiniTag>}
        <MiniTag>{adminPage.source[r.source]}</MiniTag>
        {arrived && <MiniTag>{adminPage.status.arrived}</MiniTag>}
        <span className="min-w-0 truncate text-ink-2">{r.menu}</span>
      </span>
    </Button>
  );
}
