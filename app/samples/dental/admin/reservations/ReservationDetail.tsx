import { type ReactNode, useState } from "react";
import { toast } from "sonner";
import { Button } from "../../components/ui/button";
import { Separator } from "../../components/ui/separator";
import { Textarea } from "../../components/ui/textarea";
import { adminPage } from "../../content/admin";
import { fromYmd, jpDate } from "../../lib/dates";
import {
  type ClinicData,
  clinicActions,
  fits,
  freeChairs,
  type Reservation,
} from "../../store/clinic";
import { ConfirmButton } from "../common/ConfirmButton";
import { StatusBadge } from "../common/StatusBadge";
import { statusTone } from "../common/statusTone";
import { WhenFields } from "./WhenFields";

const text = adminPage.drawer;
const L = text.labels;

type Props = { reservation: Reservation; data: ClinicData };

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-3">
      <h3 className="font-min text-base font-semibold tracking-8">{title}</h3>
      {children}
    </section>
  );
}

export function ReservationDetail({ reservation: r, data }: Props) {
  const [date, setDate] = useState(r.date);
  const [time, setTime] = useState(r.time);
  const [chair, setChair] = useState(r.chair);
  const [note, setNote] = useState(r.note);
  const free = freeChairs(data, date, time, r.minutes, r.id);
  const canMove =
    fits(fromYmd(date), time, r.minutes, data.settings) &&
    free.includes(chair) &&
    (date !== r.date || time !== r.time || chair !== r.chair);

  const rows = [
    [L.id, r.id],
    [L.when, `${jpDate(fromYmd(r.date))}　${r.time}（${adminPage.minutes(r.minutes)}）`],
    [L.chair, adminPage.chair(r.chair)],
    [L.menu, r.menu],
    [L.kind, r.kind],
    [L.name, r.name],
    [L.kana, r.kana || text.empty],
    [L.tel, r.tel || text.empty],
    [L.email, r.email || text.empty],
    [L.birth, r.birth || text.empty],
    [L.who, r.who],
    [L.source, adminPage.source[r.source]],
    [L.createdAt, jpDate(fromYmd(r.createdAt))],
  ];

  const change = (patch: Partial<Reservation>, done: string) => {
    clinicActions.change(r.id, patch);
    toast.success(done);
  };

  return (
    <>
      <div className="flex flex-wrap items-center gap-2">
        <StatusBadge tone={statusTone[r.status]}>{adminPage.status[r.status]}</StatusBadge>
        <span className="flex-1" />
        {r.status === "booked" ? (
          <>
            <ConfirmButton
              title={text.cancel}
              description={text.cancelConfirm(r.name)}
              confirm={text.cancel}
              destructive
              onConfirm={() => change({ status: "cancelled" }, text.done.cancelled)}
            >
              <Button variant="outline" size="sm">
                {text.cancel}
              </Button>
            </ConfirmButton>
            <Button size="sm" onClick={() => change({ status: "arrived" }, text.done.arrived)}>
              {text.arrive}
            </Button>
          </>
        ) : (
          <Button
            variant="outline"
            size="sm"
            onClick={() => change({ status: "booked" }, text.done.restored)}
          >
            {text.restore}
          </Button>
        )}
      </div>
      <dl className="divide-y border-y text-13">
        {rows.map(([term, value]) => (
          <div key={term} className="grid grid-cols-detail items-center gap-2 py-2">
            <dt className="text-muted-foreground">{term}</dt>
            <dd className="wrap-anywhere">{value}</dd>
          </div>
        ))}
      </dl>
      {r.status === "booked" && (
        <>
          <Section title={text.moveTitle}>
            <WhenFields
              data={data}
              date={date}
              time={time}
              minutes={r.minutes}
              chair={chair}
              ignore={r.id}
              onDate={setDate}
              onTime={setTime}
              onChair={setChair}
            />
            <Button
              variant="outline"
              className="justify-self-start"
              disabled={!canMove}
              onClick={() => change({ date, time, chair }, text.done.moved)}
            >
              {text.move}
            </Button>
          </Section>
          <Separator />
        </>
      )}
      <Section title={L.note}>
        <Textarea aria-label={L.note} value={note} onChange={(e) => setNote(e.target.value)} />
        <Button
          variant="outline"
          className="justify-self-start"
          disabled={note === r.note}
          onClick={() => change({ note }, text.saved)}
        >
          {text.saveNote}
        </Button>
      </Section>
    </>
  );
}
