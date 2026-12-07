import { Link } from "react-router";
import { Button } from "../../components/ui/button";
import { adminPage } from "../../content/admin";
import { paths } from "../../content/paths";
import type { Quote } from "../../store/office";
import type { Urgency } from "../../store/requests";
import { DeadlineText } from "../common/DeadlineText";
import { OwnerName } from "../common/OwnerName";
import { StatusBadge } from "../common/StatusBadge";
import { Panel } from "../page/Panel";

const text = adminPage.dashboard.todo;

type Item = { quote: Quote; urgency: Urgency; deadline: Date; left: number };

export function TodoList({ items, total }: { items: Item[]; total: number }) {
  return (
    <Panel
      title={text.title}
      description={text.description}
      flush
      action={
        <Button variant="outline" size="sm" asChild>
          <Link to={paths.admin("quotes", "", "status=new,estimating")}>
            {text.all}
            <span className="text-muted-foreground tabular-nums">{total}</span>
          </Link>
        </Button>
      }
    >
      {items.length ? (
        <ul className="divide-y">
          {items.map(({ quote, urgency, deadline, left }) => (
            <li key={quote.id}>
              <Link
                to={paths.admin("quotes", quote.id)}
                className="grid grid-cols-todo items-center gap-x-4 gap-y-1 px-5 py-3 transition-colors hover:bg-muted/50 max-sm:grid-cols-todo-sm"
              >
                <span className="grid min-w-0 gap-0.5">
                  <span className="flex items-center gap-2">
                    <span className="text-xs font-medium text-blue tabular-nums">{quote.id}</span>
                    <StatusBadge kind="quotes" status={quote.status} />
                  </span>
                  <span className="truncate font-medium">{quote.client.company}</span>
                </span>
                <span className="text-sm max-sm:hidden">
                  <OwnerName id={quote.owner} />
                </span>
                <span className="text-right text-sm">
                  <DeadlineText urgency={urgency} deadline={deadline} left={left} />
                </span>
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
