import { ChevronRightIcon } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Progress } from "../components/ui/progress";
import { ToggleGroup, ToggleGroupItem } from "../components/ui/toggle-group";
import { adminPage } from "../content/admin";
import { orderStatus, statusKey } from "../content/orderStatus";
import { paths } from "../content/paths";
import { useOffice } from "../store/office/OfficeContext";
import { productById, yen } from "../store/pricing";
import { useShop } from "../store/ShopContext";
import type { Order } from "../store/types";
import { TrendChart } from "./charts/TrendChart";
import { DeltaBadge } from "./common/DeltaBadge";
import { KpiCard } from "./common/KpiCard";
import { OrderStatusBadge } from "./common/OrderStatusBadge";
import { PageHeader } from "./common/PageHeader";
import { Panel } from "./common/Panel";
import { Person } from "./common/Person";
import { RowLink } from "./common/RowLink";
import { Thumb } from "./common/Thumb";
import { awaitingPayment, readyToShip } from "./orders/shipment";
import { categoryLabel } from "./products/productMeta";
import type { ScreenProps } from "./screens";
import {
  bestSellers,
  change,
  compactYen,
  newestFirst,
  period,
  stockCounts,
  timeStamp,
} from "./stats";
import { DataTable } from "./table/DataTable";
import { columnsOf } from "./table/features";
import { useNow } from "./useNow";

const text = adminPage.dash;
const head = adminPage.orders.columns;
const [, defaultDays] = text.periods;

const helper = columnsOf<Order>();
const recentColumns = helper.columns([
  helper.accessor("no", {
    header: head.no,
    cell: ({ row }) => (
      <span className="grid">
        <RowLink to={paths.admin("orders", "detail", row.original.no)}>{row.original.no}</RowLink>
        <span className="text-xs text-muted-foreground tabular-nums">
          {timeStamp(row.original.at)}
        </span>
      </span>
    ),
  }),
  helper.accessor("name", {
    header: head.customer,
    meta: { hideBelow: "md" },
    cell: ({ getValue }) => <Person name={getValue()} />,
  }),
  helper.accessor("total", {
    header: head.total,
    meta: { align: "end" },
    cell: ({ getValue }) => <span className="font-en">{yen(getValue())}</span>,
  }),
  helper.accessor("status", {
    header: head.status,
    cell: ({ getValue }) => <OrderStatusBadge status={getValue()} />,
  }),
]);

function Overview({ now, title }: { now: Date; title: string }) {
  const office = useOffice();
  const { orders, stockOverrides } = useShop();
  const [days, setDays] = useState(defaultDays);
  const all = orders.all;
  const current = period(all, now, days);
  const previous = period(all, now, days, days);
  const stock = stockCounts(stockOverrides, adminPage.lowStock);

  const kpis = [
    {
      label: text.kpis.sales,
      value: yen(current.sales),
      delta: change(current.sales, previous.sales),
    },
    {
      label: text.kpis.orders,
      value: text.orders(current.orders),
      delta: change(current.orders, previous.orders),
    },
    {
      label: text.kpis.average,
      value: yen(current.average),
      delta: change(current.average, previous.average),
    },
    {
      label: text.kpis.units,
      value: text.units(current.units),
      delta: change(current.units, previous.units),
    },
  ];

  const tasks = [
    {
      label: text.tasks.received,
      count: all.filter((order) => order.status === orderStatus.received).length,
      to: paths.admin("orders", "", "", `status=${statusKey(orderStatus.received)}`),
    },
    {
      label: text.tasks.preparing,
      count: all.filter(readyToShip).length,
      to: paths.admin("orders", "shipping"),
    },
    {
      label: text.tasks.awaitingPayment,
      count: all.filter(awaitingPayment).length,
      to: paths.admin("orders", "shipping", "waiting"),
    },
    {
      label: text.tasks.returns,
      count: office.data?.returns.filter((item) => item.status === "requested").length ?? 0,
      to: paths.admin("orders", "returns"),
    },
    {
      label: text.tasks.inquiries,
      count: office.data?.inquiries.filter((item) => item.status === "open").length ?? 0,
      to: paths.admin("customers", "inquiries"),
    },
    {
      label: text.tasks.soldOut,
      count: stock.out,
      to: paths.admin("products", "stock", "", "stock=out"),
    },
    {
      label: text.tasks.lowStock,
      count: stock.low,
      to: paths.admin("products", "stock", "", "stock=low"),
    },
  ].filter((task) => task.count > 0);

  const best = bestSellers(current.all, text.bestCount);
  const bestTop = Math.max(1, ...best.map((item) => item.sales));
  const trend = current.keys.map((day, i) => ({
    day,
    now: current.daily[i].sales,
    before: previous.daily[i]?.sales ?? 0,
  }));

  return (
    <>
      <PageHeader
        title={title}
        description={text.compare}
        actions={
          <ToggleGroup
            type="single"
            variant="outline"
            size="sm"
            value={String(days)}
            onValueChange={(value) => value && setDays(Number(value))}
            aria-label={text.periodLabel}
          >
            {text.periods.map((option) => (
              <ToggleGroupItem key={option} value={String(option)} className="px-3">
                {text.period(option)}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        }
      />

      <div className="grid grid-cols-four gap-4 max-lg:grid-cols-two">
        {kpis.map((kpi) => (
          <KpiCard
            key={kpi.label}
            label={kpi.label}
            value={kpi.value}
            note={<DeltaBadge value={kpi.delta} />}
          />
        ))}
      </div>

      <div className="grid grid-cols-dash items-start gap-4 max-xl:grid-cols-one">
        <Panel title={text.chartTitle} description={text.period(days)}>
          <TrendChart
            data={trend}
            labels={{ now: text.legend.now, before: text.legend.before }}
            format={yen}
            axis={compactYen}
            label={text.chartLabel(days)}
          />
        </Panel>

        <Panel title={text.tasksTitle} flush>
          {tasks.length === 0 ? (
            <p className="px-5 py-4 text-sm text-muted-foreground">{text.tasksDone}</p>
          ) : (
            <ul className="divide-y">
              {tasks.map((task) => (
                <li key={task.label}>
                  <Link
                    className="group flex items-center gap-3 px-5 py-3 text-sm transition-colors hover:bg-muted/50 focus-visible:bg-muted/50 focus-visible:outline-none"
                    to={task.to}
                  >
                    <span className="flex-1">{task.label}</span>
                    <Badge variant="secondary" className="font-en tabular-nums">
                      {task.count}
                    </Badge>
                    <ChevronRightIcon className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Panel>
      </div>

      <div className="grid grid-cols-dash items-start gap-4 max-xl:grid-cols-one">
        <Panel
          title={text.recentTitle}
          flush
          action={
            <Button variant="ghost" size="sm" asChild>
              <Link to={paths.admin("orders")}>
                {text.all}
                <ChevronRightIcon />
              </Link>
            </Button>
          }
        >
          <DataTable
            columns={recentColumns}
            data={newestFirst(all).slice(0, text.recentCount)}
            rowId={(order) => order.no}
            empty={adminPage.orders.empty}
            paginate={false}
          />
        </Panel>

        <Panel title={text.bestTitle} description={text.period(days)}>
          <ol className="grid gap-4">
            {best.map((item, i) => {
              const product = productById[item.id];
              return (
                <li key={item.id} className="grid grid-cols-best items-center gap-3">
                  <span className="font-en text-xs text-muted-foreground tabular-nums">
                    {i + 1}
                  </span>
                  <Thumb id={item.id} className="w-9" />
                  <span className="grid min-w-0 gap-1.5">
                    <span className="truncate text-sm">{product?.name ?? item.id}</span>
                    <Progress value={(item.sales / bestTop) * 100} className="h-1" />
                    <span className="text-xs text-muted-foreground">
                      {product ? categoryLabel(product.category) : ""}
                    </span>
                  </span>
                  <span className="grid justify-items-end gap-0.5">
                    <span className="font-en text-sm tabular-nums">{yen(item.sales)}</span>
                    <span className="text-xs text-muted-foreground">{text.units(item.qty)}</span>
                  </span>
                </li>
              );
            })}
          </ol>
        </Panel>
      </div>
    </>
  );
}

export function Dashboard({ title }: ScreenProps) {
  const now = useNow();
  return now ? <Overview now={now} title={title} /> : null;
}
