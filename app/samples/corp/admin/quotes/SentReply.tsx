import { CheckCircle2Icon, XCircleIcon } from "lucide-react";
import { toast } from "sonner";
import { Button } from "../../components/ui/button";
import { adminPage, quoteStatuses } from "../../content/admin";
import { dateTime } from "../../lib/dates";
import { yen } from "../../lib/format";
import { officeActions, type Quote, type Reply } from "../../store/office";

const text = adminPage.quote.reply;

const labelOf = (id: string) => quoteStatuses.find((item) => item.id === id)?.label ?? id;

export function SentReply({ quote, reply }: { quote: Quote; reply: Reply }) {
  const decide = (status: "won" | "lost") => {
    officeActions.setQuoteStatus([quote.id], status);
    toast.success(text.decided(labelOf(status)));
  };
  return (
    <div className="grid gap-5">
      <dl className="grid gap-4 sm:grid-cols-two">
        <div className="grid gap-1">
          <dt className="text-xs text-muted-foreground">{text.summary.amount}</dt>
          <dd className="text-2xl font-bold tabular-nums">{yen(reply.amount)}</dd>
        </div>
        <div className="grid gap-1">
          <dt className="text-xs text-muted-foreground">{text.summary.days}</dt>
          <dd className="text-lg font-medium">{text.daysValue(reply.days)}</dd>
        </div>
        <div className="grid gap-1 sm:col-span-2">
          <dt className="text-xs text-muted-foreground">{text.summary.message}</dt>
          <dd className="bg-steel px-4 py-3 text-sm leading-relaxed whitespace-pre-line">
            {reply.message}
          </dd>
        </div>
      </dl>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-4">
        <span className="text-xs text-muted-foreground tabular-nums">
          {text.sentAt(dateTime(reply.sentAt))}
        </span>
        {quote.status === "answered" && (
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm text-muted-foreground">{text.decide}</span>
            <Button variant="outline" size="sm" onClick={() => decide("lost")}>
              <XCircleIcon />
              {text.lost}
            </Button>
            <Button size="sm" onClick={() => decide("won")}>
              <CheckCircle2Icon />
              {text.won}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
