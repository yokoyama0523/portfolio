import { adminPage, quoteStatuses, visitStatuses } from "../../content/admin";
import { dateTime } from "../../lib/dates";
import { yen } from "../../lib/format";
import type { Event } from "../../store/office";
import { staffName } from "../../store/requests";
import { Panel } from "../page/Panel";

const text = adminPage.history;

const labelOf = (list: readonly { id: string; label: string }[], id: string) =>
  list.find((item) => item.id === id)?.label ?? id;

const describe = (event: Event) => {
  if (event.kind === "received") return text.received;
  if (event.kind === "owner") return text.owner(staffName(event.owner));
  if (event.kind === "reply") return text.reply(yen(event.amount));
  if (event.kind === "quote") return text.status(labelOf(quoteStatuses, event.status));
  return text.status(labelOf(visitStatuses, event.status));
};

export function HistoryPanel({ history }: { history: Event[] }) {
  const events = [...history].reverse();
  return (
    <Panel title={text.title}>
      <ol className="grid gap-4">
        {events.map((event, i) => (
          <li
            key={`${event.at}-${event.kind}`}
            className="relative grid gap-0.5 pl-5 before:absolute before:top-1.5 before:left-0 before:size-2 before:rounded-full before:bg-line-strong first:before:bg-blue"
          >
            {i < events.length - 1 && (
              <span
                aria-hidden="true"
                className="absolute top-4 -bottom-3 left-0.75 w-px bg-line"
              />
            )}
            <span className="text-sm">{describe(event)}</span>
            <time dateTime={event.at} className="text-xs text-muted-foreground tabular-nums">
              {dateTime(event.at)}
            </time>
          </li>
        ))}
      </ol>
    </Panel>
  );
}
