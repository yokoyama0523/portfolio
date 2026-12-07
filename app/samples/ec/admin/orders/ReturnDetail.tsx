import { useId, useState } from "react";
import { Link } from "react-router";
import { toast } from "sonner";
import { Button } from "../../components/ui/button";
import { Textarea } from "../../components/ui/textarea";
import { ordersPage } from "../../content/office/orders";
import { paths } from "../../content/paths";
import type { ReturnRequest } from "../../store/office/types";
import { productById, yen } from "../../store/pricing";
import { ConfirmButton } from "../common/ConfirmButton";
import { FormRow } from "../common/FormRow";
import { StatusBadge } from "../common/StatusBadge";
import { Thumb } from "../common/Thumb";
import { PageBlock } from "../page/PageBlock";
import { returnTone } from "./returnTone";
import { nextReturnStatus, reasonOf, useReturns } from "./useReturns";

const text = ordersPage.returns;
const head = text.columns;

const stepOf = (entry: ReturnRequest) => {
  if (entry.status === "inspecting") return text.steps.inspecting[entry.kind];
  if (entry.status === "requested" || entry.status === "awaiting") return text.steps[entry.status];
  return "";
};

export function ReturnDetail({ entry }: { entry: ReturnRequest }) {
  const returns = useReturns();
  const noteId = useId();
  const [note, setNote] = useState(entry.note);
  const next = nextReturnStatus[entry.status];

  return (
    <PageBlock
      title={<span className="font-en">{entry.id}</span>}
      action={
        <StatusBadge tone={returnTone[entry.status]}>{text.status[entry.status]}</StatusBadge>
      }
    >
      <div className="grid gap-5">
        <dl className="grid grid-cols-detail gap-x-3 gap-y-2 text-sm">
          <dt className="text-muted-foreground">{head.order}</dt>
          <dd>
            <Link
              className="font-en underline-offset-4 hover:underline"
              to={paths.admin("orders", "detail", entry.orderNo)}
            >
              {entry.orderNo}
            </Link>
          </dd>
          <dt className="text-muted-foreground">{head.customer}</dt>
          <dd>{entry.name}</dd>
          <dt className="text-muted-foreground">{head.kind}</dt>
          <dd>{text.kinds[entry.kind]}</dd>
          <dt className="text-muted-foreground">{head.reason}</dt>
          <dd>{reasonOf(entry.reason)}</dd>
          {entry.tracking && (
            <>
              <dt className="text-muted-foreground">{text.returnTracking}</dt>
              <dd className="font-en">{entry.tracking}</dd>
            </>
          )}
        </dl>

        <section className="grid gap-3 border-t pt-4">
          <h3 className="text-xs font-medium text-muted-foreground">{text.lines}</h3>
          <ul className="grid gap-3">
            {entry.lines.map((line) => (
              <li
                key={`${line.id}|${line.color}|${line.size}`}
                className="grid grid-cols-line items-center gap-3 text-sm"
              >
                <Thumb id={line.id} color={line.color} className="w-11" />
                <span className="grid min-w-0 gap-0.5">
                  <span className="truncate">{productById[line.id]?.name ?? line.id}</span>
                  <span className="text-xs text-muted-foreground">
                    {line.color}　{line.size}　×{line.qty}
                  </span>
                  {line.swap && <span className="text-xs">{text.swap(line.swap)}</span>}
                </span>
                <span className="font-en tabular-nums">{yen(line.price * line.qty)}</span>
              </li>
            ))}
          </ul>
          {entry.kind === "refund" && (
            <p className="flex justify-between border-t pt-3 text-sm font-semibold">
              <span>{text.refund}</span>
              <span className="font-en tabular-nums">{yen(entry.refund)}</span>
            </p>
          )}
        </section>

        <div className="grid gap-2 border-t pt-4">
          <FormRow id={noteId} label={text.note}>
            <Textarea id={noteId} value={note} onChange={(event) => setNote(event.target.value)} />
          </FormRow>
          <Button
            variant="outline"
            size="sm"
            className="justify-self-end"
            disabled={note === entry.note}
            onClick={() => {
              returns.save(entry.id, { note });
              toast.success(text.noteSaved);
            }}
          >
            {text.saveNote}
          </Button>
        </div>

        {next && (
          <div className="grid gap-2 border-t pt-4">
            {entry.status === "inspecting" && (
              <p className="text-xs text-muted-foreground">{text.stocked}</p>
            )}
            <Button onClick={() => toast.success(returns.advance(entry))}>{stepOf(entry)}</Button>
            <ConfirmButton
              title={text.decline}
              description={text.declineConfirm}
              confirm={text.decline}
              destructive
              onConfirm={() => toast.success(returns.decline(entry))}
            >
              <Button variant="ghost" className="text-destructive hover:text-destructive">
                {text.decline}
              </Button>
            </ConfirmButton>
          </div>
        )}
      </div>
    </PageBlock>
  );
}
