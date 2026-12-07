import { adminPage } from "../../content/admin";
import { fullDate } from "../../lib/dates";
import { percent, yen } from "../../lib/format";
import type { OfficeData } from "../../store/office";
import { PageHeader } from "../page/PageHeader";
import { StatCard } from "../page/StatCard";
import { RequestChart } from "./RequestChart";
import { TodoList } from "./TodoList";
import { useDashboard } from "./useDashboard";
import { VisitAgenda } from "./VisitAgenda";

const text = adminPage.dashboard;

export function Dashboard({ title, data }: { title: string; data: OfficeData }) {
  const view = useDashboard(data);
  const { stats } = view;
  return (
    <>
      <PageHeader title={title} description={text.lead(fullDate(view.today))} />
      <div className="grid grid-cols-2 gap-3 sm:gap-4 @4xl/page:grid-cols-4">
        <StatCard
          label={text.kpis.open}
          value={adminPage.common.count(stats.open)}
          note={text.kpis.openNote(stats.overdue, stats.unassigned)}
          tone={stats.overdue ? "alert" : "plain"}
        />
        <StatCard
          label={text.kpis.month}
          value={adminPage.common.count(stats.thisMonth)}
          note={text.kpis.monthNote(stats.lastMonth)}
        />
        <StatCard
          label={text.kpis.replyDays}
          value={text.kpis.replyDaysValue(stats.replyDays.toFixed(1))}
          note={text.kpis.replyDaysNote(data.settings.replyDays)}
        />
        <StatCard
          label={text.kpis.winRate}
          value={percent(stats.winRate)}
          note={text.kpis.winRateNote(stats.decided, yen(stats.wonAmount))}
        />
      </div>
      <div className="grid items-start gap-6 lg:grid-cols-dash">
        <TodoList items={view.todo} total={view.openCount} />
        <VisitAgenda visits={view.visits} />
      </div>
      <RequestChart months={view.months} />
    </>
  );
}
