import { AlertTriangleIcon, CalendarDaysIcon, ClockIcon, UsersIcon } from "lucide-react";
import { adminPage } from "../../content/admin";
import { dateTime, dayAt } from "../../lib/dates";
import { cn } from "../../lib/utils";
import type { OfficeData, Visit } from "../../store/office";
import { visitDayTaken } from "../../store/requests";
import { ClientPanel } from "../common/ClientPanel";
import { HistoryPanel } from "../common/HistoryPanel";
import { MemoPanel } from "../common/MemoPanel";
import { OwnerPanel } from "../common/OwnerPanel";
import { StatusBadge } from "../common/StatusBadge";
import { Columns } from "../page/Columns";
import { PageHeader } from "../page/PageHeader";
import { Panel } from "../page/Panel";
import { VisitActions } from "./VisitActions";

const text = adminPage.visit;

const stateTones = {
  new: "border-blue bg-drop text-blue",
  confirmed: "border-line bg-steel text-ink",
  done: "border-line bg-steel text-mute",
  cancelled: "border-line bg-steel text-mute",
};

export function VisitDetail({ visit, data }: { visit: Visit; data: OfficeData }) {
  const clash =
    (visit.status === "new" || visit.status === "confirmed") &&
    visitDayTaken(data.visits, visit.date, visit.id);
  return (
    <>
      <PageHeader
        title={
          <>
            <span className="tabular-nums">{visit.id}</span>
            <StatusBadge kind="visits" status={visit.status} />
          </>
        }
        description={
          <span className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="font-medium text-ink">{visit.client.company}</span>
            <span className="tabular-nums">{text.received(dateTime(visit.receivedAt))}</span>
          </span>
        }
        actions={<VisitActions visit={visit} />}
      />
      <Columns
        main={
          <>
            <p className={cn("border px-4 py-3 text-sm", stateTones[visit.status])}>
              {text.states[visit.status]}
            </p>
            {clash && (
              <p className="flex items-center gap-2 border border-err px-4 py-3 text-sm text-err">
                <AlertTriangleIcon className="size-4 flex-none" aria-hidden="true" />
                {text.clash}
              </p>
            )}
            <Panel title={text.sections.plan}>
              <div className="grid gap-5">
                <div className="grid gap-4 sm:grid-cols-three">
                  <div className="flex items-start gap-3">
                    <CalendarDaysIcon className="mt-0.5 size-5 text-blue" aria-hidden="true" />
                    <div className="grid gap-0.5">
                      <span className="text-xs text-muted-foreground">{text.fields.date}</span>
                      <span className="text-base font-bold">{dayAt(visit.date, visit.time)}</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <ClockIcon className="mt-0.5 size-5 text-blue" aria-hidden="true" />
                    <div className="grid gap-0.5">
                      <span className="text-xs text-muted-foreground">{text.fields.length}</span>
                      <span className="text-base font-bold">{text.minutes}</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <UsersIcon className="mt-0.5 size-5 text-blue" aria-hidden="true" />
                    <div className="grid gap-0.5">
                      <span className="text-xs text-muted-foreground">{text.fields.people}</span>
                      <span className="text-base font-bold">{visit.people}</span>
                    </div>
                  </div>
                </div>
                <div className="grid gap-2 border-t pt-4">
                  <span className="text-xs text-muted-foreground">{text.fields.interests}</span>
                  <ul className="flex flex-wrap gap-2">
                    {visit.interests.map((interest) => (
                      <li key={interest} className="border bg-steel px-2.5 py-1 text-sm">
                        {interest}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Panel>
            <Panel title={text.sections.note}>
              <p className="text-sm leading-relaxed whitespace-pre-line">
                {visit.note || <span className="text-muted-foreground">{text.noNote}</span>}
              </p>
            </Panel>
          </>
        }
        side={
          <>
            <ClientPanel client={visit.client} />
            <OwnerPanel kind="visits" id={visit.id} owner={visit.owner} />
            <MemoPanel key={visit.id} kind="visits" id={visit.id} memo={visit.memo} />
            <HistoryPanel history={visit.history} />
          </>
        }
      />
    </>
  );
}
