import { ChevronLeftIcon, ChevronRightIcon, PlusIcon } from "lucide-react";
import { Button } from "../../components/ui/button";
import { adminPage } from "../../content/admin";
import { addDays, jpDate, startOfToday } from "../../lib/dates";
import type { Reservation, Settings } from "../../store/clinic";
import { PageHeader } from "../common/PageHeader";
import { Panel } from "../common/Panel";
import type { Slot } from "../useAdminScreen";
import { buildDay } from "./buildDay";
import { DayKpis } from "./DayKpis";
import { ReservationRows } from "./ReservationRows";
import { Schedule } from "./Schedule";

const text = adminPage.day;

type Props = {
  title: string;
  description: string;
  date: Date;
  reservations: Reservation[];
  settings: Settings;
  onDate: (date: Date) => void;
  onOpen: (id: string) => void;
  onNew: (slot: Slot) => void;
};

export function DayView({
  title,
  description,
  date,
  reservations,
  settings,
  onDate,
  onOpen,
  onNew,
}: Props) {
  const day = buildDay(date, reservations, settings);
  return (
    <>
      <PageHeader
        title={title}
        description={description}
        actions={
          <Button
            onClick={() =>
              onNew({
                date: day.day,
                time: day.times[0] ?? settings.week[date.getDay()].am.start,
                chair: 1,
              })
            }
          >
            <PlusIcon />
            {text.add}
          </Button>
        }
      />
      <div className="flex flex-wrap items-center gap-2">
        <Button
          variant="outline"
          size="icon"
          aria-label={text.prev}
          onClick={() => onDate(addDays(date, -1))}
        >
          <ChevronLeftIcon />
        </Button>
        <Button
          variant="outline"
          size="icon"
          aria-label={text.next}
          onClick={() => onDate(addDays(date, 1))}
        >
          <ChevronRightIcon />
        </Button>
        <Button variant="outline" onClick={() => onDate(startOfToday())}>
          {text.today}
        </Button>
        <h2 className="ml-2 font-min text-lg font-semibold tracking-8" aria-live="polite">
          {`${date.getFullYear()}年${jpDate(date)}`}
        </h2>
      </div>
      <DayKpis kpis={day.kpis} />
      {day.closed ? (
        <Panel>
          <p className="text-muted-foreground">{text.closed}</p>
        </Panel>
      ) : (
        <Schedule day={day} onOpen={onOpen} onNew={onNew} />
      )}
      {day.outside.length > 0 && (
        <Panel title={text.outsideTitle} description={text.outsideLead} className="border-sun">
          <ReservationRows rows={day.outside} withChair onOpen={onOpen} />
        </Panel>
      )}
      {day.cancelled.length > 0 && (
        <Panel title={text.cancelledTitle}>
          <ReservationRows rows={day.cancelled} onOpen={onOpen} />
        </Panel>
      )}
    </>
  );
}
