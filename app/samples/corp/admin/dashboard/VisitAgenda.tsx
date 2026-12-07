import { Link } from "react-router";
import { Button } from "../../components/ui/button";
import { adminPage } from "../../content/admin";
import { paths } from "../../content/paths";
import { dayNames, fromYmd } from "../../lib/dates";
import type { Visit } from "../../store/office";
import { StatusBadge } from "../common/StatusBadge";
import { Panel } from "../page/Panel";

const text = adminPage.dashboard.visits;

function DateTile({ date }: { date: string }) {
  const day = fromYmd(date);
  return (
    <span className="grid w-12 flex-none place-items-center border py-1 leading-tight">
      <span className="text-xs text-muted-foreground">{day.getMonth() + 1}月</span>
      <span className="text-lg font-bold tabular-nums">{day.getDate()}</span>
      <span className="text-xs text-muted-foreground">{dayNames[day.getDay()]}</span>
    </span>
  );
}

export function VisitAgenda({ visits }: { visits: Visit[] }) {
  return (
    <Panel
      title={text.title}
      description={text.description}
      flush
      action={
        <Button variant="outline" size="sm" asChild>
          <Link to={paths.admin("visits")}>{text.all}</Link>
        </Button>
      }
    >
      {visits.length ? (
        <ul className="divide-y">
          {visits.map((visit) => (
            <li key={visit.id}>
              <Link
                to={paths.admin("visits", visit.id)}
                className="flex items-center gap-4 px-5 py-3 transition-colors hover:bg-muted/50"
              >
                <DateTile date={visit.date} />
                <span className="grid min-w-0 flex-1 gap-0.5">
                  <span className="truncate font-medium">{visit.client.company}</span>
                  <span className="truncate text-xs text-muted-foreground">
                    {visit.time}　{visit.people}　{visit.interests.join("、")}
                  </span>
                </span>
                <StatusBadge kind="visits" status={visit.status} />
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="px-5 py-10 text-center text-sm text-muted-foreground">{text.empty}</p>
      )}
    </Panel>
  );
}
