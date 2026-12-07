import { SendIcon } from "lucide-react";
import { Link } from "react-router";
import { toast } from "sonner";
import { Button } from "../../components/ui/button";
import { ordersPage } from "../../content/office/orders";
import { paths } from "../../content/paths";
import type { AbandonedCart } from "../../store/office/types";
import { yen } from "../../store/pricing";
import { useShop } from "../../store/ShopContext";
import { CountTabs } from "../common/CountTabs";
import { KpiCard } from "../common/KpiCard";
import { KpiGrid } from "../common/KpiGrid";
import { PageHeader } from "../common/PageHeader";
import { Panel } from "../common/Panel";
import { Person } from "../common/Person";
import { StatusBadge, type Tone } from "../common/StatusBadge";
import { Thumb } from "../common/Thumb";
import type { ScreenProps } from "../screens";
import { compactYen, timeStamp } from "../stats";
import { DataTable } from "../table/DataTable";
import { columnsOf } from "../table/features";
import { useNow } from "../useNow";
import { useQueryState } from "../useQueryState";
import { type CartState, cartStateOf, cartTotal, hoursSince, useAbandoned } from "./useAbandoned";

const text = ordersPage.abandoned;
const head = text.columns;
const ALL = "all";
const tones: Record<CartState, Tone> = { open: "warn", reminded: "info", recovered: "ok" };

const helper = columnsOf<AbandonedCart>();
const cartColumns = (now: Date, members: Record<string, unknown>) =>
  helper.columns([
    helper.accessor("at", {
      header: head.at,
      enableSorting: true,
      sortDescFirst: true,
      meta: { hideBelow: "md" },
      cell: ({ getValue }) => (
        <span className="grid whitespace-nowrap">
          {text.ago(hoursSince(getValue(), now))}
          <span className="font-en text-xs text-muted-foreground tabular-nums">
            {timeStamp(getValue())}
          </span>
        </span>
      ),
    }),
    helper.accessor("name", {
      header: head.customer,
      cell: ({ row }) => {
        const cart = row.original;
        const member = cart.email in members;
        const person = <Person name={cart.name} sub={member ? cart.email : text.guest} />;
        return member ? (
          <Link
            className="relative z-1 underline-offset-4 hover:underline"
            to={paths.admin("customers", "detail", cart.email)}
          >
            {person}
          </Link>
        ) : (
          person
        );
      },
    }),
    helper.display({
      id: "items",
      header: head.items,
      meta: { hideBelow: "xl" },
      cell: ({ row }) => (
        <span className="flex items-center gap-1">
          {row.original.lines.map((line) => (
            <Thumb
              key={`${line.id}|${line.color}|${line.size}`}
              id={line.id}
              color={line.color}
              className="w-6.5"
            />
          ))}
        </span>
      ),
    }),
    helper.accessor(cartTotal, {
      id: "total",
      header: head.total,
      enableSorting: true,
      meta: { align: "end" },
      cell: ({ getValue }) => <span className="font-en">{yen(getValue())}</span>,
    }),
    helper.accessor("step", {
      header: head.step,
      meta: { hideBelow: "xl" },
      cell: ({ getValue }) => <span className="whitespace-nowrap">{text.steps[getValue()]}</span>,
    }),
    helper.accessor("device", {
      header: head.device,
      meta: { hideBelow: "2xl" },
      cell: ({ getValue }) => (
        <span className="whitespace-nowrap text-muted-foreground">{text.devices[getValue()]}</span>
      ),
    }),
    helper.accessor(cartStateOf, {
      id: "status",
      header: head.status,
      meta: { wrap: true },
      cell: ({ row, getValue }) => {
        const state = getValue();
        const cart = row.original;
        return (
          <span className="grid justify-items-start gap-1">
            <StatusBadge tone={tones[state]}>{text.status[state]}</StatusBadge>
            {state === "reminded" && (
              <span className="font-en text-xs text-muted-foreground">
                {text.remindedAt(timeStamp(cart.remindedAt))}
              </span>
            )}
            {state === "recovered" && (
              <Link
                className="relative z-1 font-en text-xs text-muted-foreground underline-offset-4 hover:underline"
                to={paths.admin("orders", "detail", cart.recoveredNo)}
              >
                {text.recoveredBy(cart.recoveredNo)}
              </Link>
            )}
          </span>
        );
      },
    }),
  ]);

function Board({ now }: { now: Date }) {
  const { users } = useShop();
  const { carts, stats, remind } = useAbandoned(now);
  const [status, setStatus] = useQueryState("status");
  const rows = carts.filter((cart) => !status || cartStateOf(cart) === status);
  const tabs = text.tabs.map((item) => ({
    id: item.id || ALL,
    label: item.label,
    count: carts.filter((cart) => !item.id || cartStateOf(cart) === item.id).length,
  }));

  return (
    <>
      <KpiGrid>
        <KpiCard label={text.stats.count} value={stats.count} />
        <KpiCard label={text.stats.value} value={compactYen(stats.value)} />
        <KpiCard label={text.stats.recovered} value={stats.recovered} />
        <KpiCard label={text.stats.rate} value={`${stats.rate}%`} />
      </KpiGrid>
      <Panel flush>
        <div className="border-b px-4 py-3">
          <CountTabs
            items={tabs}
            value={status || ALL}
            label={text.lead}
            onChange={(id) => setStatus(id === ALL ? "" : id)}
          />
        </div>
        <DataTable
          columns={cartColumns(now, users)}
          data={rows}
          rowId={(cart) => cart.id}
          empty={text.empty}
          selectable={(cart) => cart.id}
          canSelect={(cart) => cartStateOf(cart) === "open"}
          bulk={(picked, clear) => (
            <Button
              size="sm"
              onClick={() => {
                remind(picked.map((cart) => cart.id));
                toast.success(text.reminded(picked.length));
                clear();
              }}
            >
              <SendIcon />
              {text.remindSelected(picked.length)}
            </Button>
          )}
        />
      </Panel>
    </>
  );
}

export function Abandoned({ title }: ScreenProps) {
  const now = useNow();
  return (
    <>
      <PageHeader title={title} description={text.lead} />
      {now && <Board now={now} />}
    </>
  );
}
