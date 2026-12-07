import { useState } from "react";
import { toast } from "sonner";
import { Button } from "../../../components/ui/button";
import { Textarea } from "../../../components/ui/textarea";
import { ordersPage } from "../../../content/office/orders";
import { cn } from "../../../lib/utils";
import type { Order } from "../../../store/types";
import { PageBlock } from "../../page/PageBlock";
import { timeStamp } from "../../stats";
import { useOrderActions } from "../useOrderActions";
import { useTimeline } from "../useTimeline";

const text = ordersPage.detail;

export function OrderTimeline({ order, now }: { order: Order; now: Date }) {
  const actions = useOrderActions();
  const [memo, setMemo] = useState("");
  const list = useTimeline(order, now);
  const note = memo.trim();

  return (
    <PageBlock title={text.timeline}>
      <form
        className="mb-6 grid gap-2"
        onSubmit={(event) => {
          event.preventDefault();
          if (!note) return;
          actions.memo(order, note);
          setMemo("");
          toast.success(text.events.memo);
        }}
      >
        <Textarea
          aria-label={text.staffNote}
          placeholder={text.memoPlaceholder}
          value={memo}
          onChange={(event) => setMemo(event.target.value)}
        />
        <Button
          type="submit"
          variant="outline"
          size="sm"
          className="justify-self-end"
          disabled={!note}
        >
          {text.addMemo}
        </Button>
      </form>
      <ol className="grid border-l">
        {list.map((event) => (
          <li
            key={event.id}
            className="relative grid gap-1 pb-5 pl-5 before:absolute before:top-1.5 before:-left-1 before:size-2 before:rounded-full before:border-2 before:border-background before:bg-muted-foreground last:pb-0"
          >
            <span
              className={cn(
                "text-sm",
                event.memo && "rounded-md bg-muted px-3 py-2 leading-relaxed whitespace-pre-wrap",
              )}
            >
              {event.text}
            </span>
            <span className="text-xs text-muted-foreground tabular-nums">
              {timeStamp(event.at)}　{event.by}
            </span>
          </li>
        ))}
      </ol>
    </PageBlock>
  );
}
