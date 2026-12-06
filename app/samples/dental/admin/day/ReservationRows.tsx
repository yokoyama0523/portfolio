import { Button } from "../../components/ui/button";
import { adminPage } from "../../content/admin";
import type { Reservation } from "../../store/clinic";

type Props = { rows: Reservation[]; withChair?: boolean; onOpen: (id: string) => void };

export function ReservationRows({ rows, withChair = false, onOpen }: Props) {
  return (
    <ul className="divide-y">
      {rows.map((r) => (
        <li key={r.id}>
          <Button
            variant="ghost"
            className="h-auto w-full justify-start gap-3.5 rounded-none px-0 py-2 text-13 font-normal text-muted-foreground hover:bg-transparent hover:text-foreground"
            onClick={() => onOpen(r.id)}
          >
            <span className="tabular-nums">{r.time}</span>
            <b className="font-medium text-foreground">{r.name}</b>
            <span>{r.menu}</span>
            {withChair && <span>{adminPage.chair(r.chair)}</span>}
          </Button>
        </li>
      ))}
    </ul>
  );
}
