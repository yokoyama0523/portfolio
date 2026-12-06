import { DownloadIcon, PlusIcon } from "lucide-react";
import { Link } from "react-router";
import { toast } from "sonner";
import { Button } from "../../components/ui/button";
import { adminPage } from "../../content/admin";
import { ordersPage } from "../../content/office/orders";
import { orderStatus, orderStatuses, statusKey } from "../../content/orderStatus";
import { paths } from "../../content/paths";
import { download } from "../../lib/download";
import { productById, yen } from "../../store/pricing";
import { useShop } from "../../store/ShopContext";
import type { Order, Payment } from "../../store/types";
import { CountTabs } from "../common/CountTabs";
import { FilterSelect } from "../common/FilterSelect";
import { OrderStatusBadge } from "../common/OrderStatusBadge";
import { PageHeader } from "../common/PageHeader";
import { Panel } from "../common/Panel";
import { Person } from "../common/Person";
import { RowLink } from "../common/RowLink";
import { SearchInput } from "../common/SearchInput";
import { StatusBadge } from "../common/StatusBadge";
import { Thumb } from "../common/Thumb";
import { Toolbar } from "../common/Toolbar";
import type { ScreenProps } from "../screens";
import { newestFirst, ordersCsv, timeStamp } from "../stats";
import { DataTable } from "../table/DataTable";
import { columnsOf } from "../table/features";
import { useQueryState } from "../useQueryState";
import { awaitingPayment } from "./shipment";
import { useOrderActions } from "./useOrderActions";

const text = adminPage.orders;
const head = text.columns;
const extra = ordersPage.list;
const SHOWN_THUMBS = 3;
const ALL = "all";
const payments = Object.keys(text.payNames) as Payment[];
const bulkStatuses = [orderStatus.preparing, orderStatus.done];

const csvRow = (order: Order) => [
  order.no,
  order.at,
  order.name,
  order.email,
  order.total,
  adminPage.payShort[order.pay],
  order.status,
  order.tracking,
  order.items
    .map(
      (item) => `${productById[item.id]?.name ?? item.id} ${item.color} ${item.size}×${item.qty}`,
    )
    .join("; "),
];

function Thumbs({ order }: { order: Order }) {
  const rest = order.items.length - SHOWN_THUMBS;
  return (
    <span className="flex items-center gap-1">
      {order.items.slice(0, SHOWN_THUMBS).map((item) => (
        <Thumb
          key={`${item.id}|${item.color}|${item.size}`}
          id={item.id}
          color={item.color}
          className="w-6.5"
        />
      ))}
      {rest > 0 && (
        <span className="ml-1 font-en text-xs text-muted-foreground">{text.more(rest)}</span>
      )}
    </span>
  );
}

const helper = columnsOf<Order>();
const columns = helper.columns([
  helper.accessor("no", {
    header: head.no,
    enableSorting: true,
    cell: ({ row, getValue }) => (
      <span className="grid">
        <RowLink to={paths.admin("orders", "detail", getValue())}>{getValue()}</RowLink>
        <span className="text-xs text-muted-foreground md:hidden">{row.original.name}</span>
      </span>
    ),
  }),
  helper.accessor("at", {
    header: head.at,
    enableSorting: true,
    sortDescFirst: true,
    meta: { hideBelow: "md" },
    cell: ({ getValue }) => (
      <span className="font-en whitespace-nowrap text-muted-foreground tabular-nums">
        {timeStamp(getValue())}
      </span>
    ),
  }),
  helper.accessor("name", {
    header: head.customer,
    meta: { hideBelow: "md" },
    cell: ({ getValue }) => <Person name={getValue()} />,
  }),
  helper.display({
    id: "items",
    header: head.items,
    meta: { hideBelow: "xl" },
    cell: ({ row }) => <Thumbs order={row.original} />,
  }),
  helper.accessor("total", {
    header: head.total,
    enableSorting: true,
    sortDescFirst: true,
    meta: { align: "end" },
    cell: ({ row }) => (
      <span className="grid font-en whitespace-nowrap">
        {yen(row.original.total)}
        {row.original.coupon && (
          <span className="text-xs text-muted-foreground">{row.original.coupon}</span>
        )}
      </span>
    ),
  }),
  helper.accessor("pay", {
    header: head.pay,
    meta: { hideBelow: "xl" },
    cell: ({ row }) => (
      <span className="flex items-center gap-2 whitespace-nowrap text-muted-foreground">
        {adminPage.payShort[row.original.pay]}
        {awaitingPayment(row.original) && <StatusBadge tone="warn">{extra.waiting}</StatusBadge>}
      </span>
    ),
  }),
  helper.accessor("status", {
    header: head.status,
    cell: ({ getValue }) => <OrderStatusBadge status={getValue()} />,
  }),
]);

export function OrderList({ title }: ScreenProps) {
  const { orders } = useShop();
  const actions = useOrderActions();
  const [status, setStatus] = useQueryState("status");
  const [pay, setPay] = useQueryState("pay");
  const [channel, setChannel] = useQueryState("channel");
  const [query, setQuery] = useQueryState("q");

  const keyword = query.trim().toLowerCase();
  const matched = newestFirst(orders.all).filter(
    (order) =>
      (!pay || order.pay === pay) &&
      (!channel || order.channel === channel) &&
      (!keyword ||
        `${order.no}${order.name}${order.email}${order.coupon}`.toLowerCase().includes(keyword)),
  );
  const shown = matched.filter((order) => !status || statusKey(order.status) === status);

  const tabs = [
    { id: ALL, label: text.all, count: matched.length },
    ...orderStatuses.map((value) => ({
      id: statusKey(value),
      label: value,
      count: matched.filter((order) => order.status === value).length,
    })),
  ];

  const bulkSet = (picked: Order[], next: string, clear: () => void) => {
    for (const order of picked) actions.setStatus(order, next);
    toast.success(text.bulkDone(picked.length, next));
    clear();
  };

  return (
    <>
      <PageHeader
        title={title}
        actions={
          <>
            <Button
              variant="outline"
              onClick={() => download(text.csvName, ordersCsv(text.csvHead, shown.map(csvRow)))}
            >
              <DownloadIcon />
              {text.csv}
            </Button>
            <Button asChild>
              <Link to={paths.admin("orders", "new")}>
                <PlusIcon />
                {extra.create}
              </Link>
            </Button>
          </>
        }
      />
      <Panel flush>
        <div className="px-4 pt-3">
          <CountTabs
            items={tabs}
            value={status || ALL}
            label={text.tabsLabel}
            onChange={(id) => setStatus(id === ALL ? "" : id)}
          />
        </div>
        <Toolbar>
          <SearchInput
            value={query}
            onChange={setQuery}
            label={text.search}
            className="flex-1 max-md:basis-full"
          />
          <FilterSelect
            value={pay}
            onChange={setPay}
            label={text.allPayments}
            allLabel={text.allPayments}
            options={payments.map((item) => ({ value: item, label: text.payNames[item] }))}
          />
          <FilterSelect
            value={channel}
            onChange={setChannel}
            label={extra.channels[""]}
            allLabel={extra.channels[""]}
            options={Object.entries(extra.channels)
              .filter(([value]) => value)
              .map(([value, label]) => ({ value, label }))}
          />
        </Toolbar>
        <DataTable
          columns={columns}
          data={shown}
          rowId={(order) => order.no}
          empty={text.empty}
          selectable={(order) => order.no}
          bulk={(picked, clear) => (
            <>
              <span className="text-muted-foreground">{text.bulkLabel}</span>
              {bulkStatuses.map((next) => (
                <Button
                  key={next}
                  variant="outline"
                  size="sm"
                  onClick={() => bulkSet(picked, next, clear)}
                >
                  {next}
                </Button>
              ))}
            </>
          )}
        />
      </Panel>
    </>
  );
}
