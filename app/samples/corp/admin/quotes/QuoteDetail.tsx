import { Badge } from "../../components/ui/badge";
import { adminPage } from "../../content/admin";
import { dateTime, startOfToday } from "../../lib/dates";
import type { OfficeData, Quote } from "../../store/office";
import { urgencyOf } from "../../store/requests";
import { ClientPanel } from "../common/ClientPanel";
import { DeadlineText } from "../common/DeadlineText";
import { HistoryPanel } from "../common/HistoryPanel";
import { MemoPanel } from "../common/MemoPanel";
import { OwnerPanel } from "../common/OwnerPanel";
import { StatusBadge } from "../common/StatusBadge";
import { Columns } from "../page/Columns";
import { PageHeader } from "../page/PageHeader";
import { Panel } from "../page/Panel";
import { DrawingList } from "./DrawingList";
import { PartsTable } from "./PartsTable";
import { QuoteActions } from "./QuoteActions";
import { ReplyForm } from "./ReplyForm";
import { SentReply } from "./SentReply";

const text = adminPage.quote;

export function QuoteDetail({ quote, data }: { quote: Quote; data: OfficeData }) {
  const due = urgencyOf(quote, data.settings, startOfToday());
  return (
    <>
      <PageHeader
        title={
          <>
            <span className="tabular-nums">{quote.id}</span>
            <StatusBadge kind="quotes" status={quote.status} />
          </>
        }
        description={
          <span className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="font-medium text-ink">{quote.client.company}</span>
            <span className="tabular-nums">{text.received(dateTime(quote.receivedAt))}</span>
            {due.urgency !== "done" && (
              <span className="inline-flex items-center gap-1.5">
                {text.deadline}
                <DeadlineText {...due} />
              </span>
            )}
          </span>
        }
        actions={<QuoteActions quote={quote} />}
      />
      <Columns
        main={
          <>
            <Panel
              title={text.sections.parts}
              action={
                <Badge variant="outline" className="rounded-none tabular-nums">
                  {adminPage.common.count(quote.parts.length)}
                </Badge>
              }
              flush
            >
              <PartsTable parts={quote.parts} />
            </Panel>
            <Panel title={text.sections.drawings}>
              <DrawingList drawings={quote.drawings} />
            </Panel>
            <Panel title={text.sections.request}>
              <dl className="grid grid-cols-field gap-x-3 gap-y-3 text-sm">
                <dt className="text-muted-foreground">{text.request.due}</dt>
                <dd className="font-medium">{quote.due}</dd>
                <dt className="text-muted-foreground">{text.request.note}</dt>
                <dd className="leading-relaxed whitespace-pre-line">
                  {quote.note || (
                    <span className="text-muted-foreground">{text.request.noNote}</span>
                  )}
                </dd>
              </dl>
            </Panel>
            <Panel
              title={text.sections.reply}
              description={quote.reply ? undefined : text.reply.description}
            >
              {quote.reply ? (
                <SentReply quote={quote} reply={quote.reply} />
              ) : (
                <ReplyForm quote={quote} />
              )}
            </Panel>
          </>
        }
        side={
          <>
            <ClientPanel client={quote.client} />
            <OwnerPanel kind="quotes" id={quote.id} owner={quote.owner} />
            <MemoPanel key={quote.id} kind="quotes" id={quote.id} memo={quote.memo} />
            <HistoryPanel history={quote.history} />
          </>
        }
      />
    </>
  );
}
