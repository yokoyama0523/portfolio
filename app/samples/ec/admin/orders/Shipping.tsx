import { DownloadIcon, PrinterIcon, TruckIcon } from "lucide-react";
import { useState } from "react";
import { Navigate } from "react-router";
import { toast } from "sonner";
import { Button } from "../../components/ui/button";
import { Textarea } from "../../components/ui/textarea";
import { adminPage } from "../../content/admin";
import { checkoutPage } from "../../content/checkout";
import { ordersPage } from "../../content/office/orders";
import { paths } from "../../content/paths";
import { fromYmd, shortDateWithDay, ymd } from "../../lib/dates";
import { islandOf } from "../../store/shipping";
import type { Order } from "../../store/types";
import { CommitInput } from "../common/CommitInput";
import { CountTabs } from "../common/CountTabs";
import { RowLink } from "../common/RowLink";
import { StatusBadge } from "../common/StatusBadge";
import { Page } from "../page/Page";
import { PageActionBar } from "../page/PageActionBar";
import { PageBlock } from "../page/PageBlock";
import { PageTitle } from "../page/PageTitle";
import type { ScreenProps } from "../screens";
import { newestFirst } from "../stats";
import { DataTable } from "../table/DataTable";
import { columnsOf } from "../table/features";
import { useNow } from "../useNow";
import { Slip } from "./Slip";
import { useOrderActions } from "./useOrderActions";
import { useShipping } from "./useShipping";

const text = ordersPage.shipping;
const head = text.columns;
const none = checkoutPage.delivery.none;
const [readyTab] = text.tabs;
const tabPath = (tab: string) => paths.admin("orders", "shipping", tab === readyTab.id ? "" : tab);

type ColumnArgs = {
  tab: string;
  today: string;
  shipBy: (order: Order) => string;
  trackingOf: (order: Order) => string;
  setTracking: (no: string, value: string) => void;
};

const helper = columnsOf<Order>();
const shippingColumns = ({ tab, today, shipBy, trackingOf, setTracking }: ColumnArgs) =>
  helper.columns([
    helper.accessor("no", {
      header: head.no,
      cell: ({ row, getValue }) => (
        <span className="grid">
          <RowLink to={paths.admin("orders", "detail", getValue())}>{getValue()}</RowLink>
          <span className="text-xs text-muted-foreground md:hidden">{row.original.addr.name}</span>
        </span>
      ),
    }),
    helper.accessor((order) => order.addr.name, {
      id: "name",
      header: head.name,
      meta: { hideBelow: "md" },
      cell: ({ getValue }) => <span className="whitespace-nowrap">{getValue()}</span>,
    }),
    helper.accessor((order) => order.addr.pref, {
      id: "area",
      header: head.area,
      meta: { hideBelow: "xl" },
      cell: ({ row }) => {
        const island = islandOf(row.original.addr.zip);
        return (
          <span className="grid whitespace-nowrap">
            {row.original.addr.pref}
            {island && <span className="text-xs text-muted-foreground">{island}</span>}
          </span>
        );
      },
    }),
    helper.accessor((order) => (tab === "today" ? order.shippedAt : shipBy(order)), {
      id: "shipBy",
      header: head.shipBy,
      enableSorting: true,
      meta: { hideBelow: "md" },
      cell: ({ getValue }) => {
        const day = getValue();
        return (
          <span className="flex items-center gap-2 font-en whitespace-nowrap tabular-nums">
            {shortDateWithDay(fromYmd(day))}
            {tab === readyTab.id && today && day < today && (
              <StatusBadge tone="sale">{text.late}</StatusBadge>
            )}
            {tab === readyTab.id && day === today && (
              <StatusBadge tone="info">{text.today}</StatusBadge>
            )}
          </span>
        );
      },
    }),
    helper.accessor((order) => order.delivery.date, {
      id: "delivery",
      header: head.delivery,
      meta: { hideBelow: "md" },
      cell: ({ row }) => {
        const { date, time } = row.original.delivery;
        return (
          <span className="grid whitespace-nowrap text-muted-foreground">
            {date === none ? none : shortDateWithDay(fromYmd(date))}
            {time !== none && <span>{time}</span>}
          </span>
        );
      },
    }),
    helper.accessor((order) => order.items.reduce((sum, item) => sum + item.qty, 0), {
      id: "items",
      header: head.items,
      meta: { align: "end", hideBelow: "xl" },
      cell: ({ getValue }) => <span className="font-en">{text.units(getValue())}</span>,
    }),
    helper.accessor("pay", {
      header: head.pay,
      meta: { hideBelow: "xl" },
      cell: ({ getValue }) => (
        <span className="whitespace-nowrap text-muted-foreground">
          {adminPage.payShort[getValue()]}
        </span>
      ),
    }),
    helper.display({
      id: "tracking",
      header: head.tracking,
      cell: ({ row }) =>
        tab === readyTab.id ? (
          <CommitInput
            className="relative z-1 h-8 w-44 font-en tabular-nums"
            aria-label={`${row.original.no} ${head.tracking}`}
            placeholder={ordersPage.detail.trackingPlaceholder}
            value={trackingOf(row.original)}
            onCommit={(value) => setTracking(row.original.no, value)}
          />
        ) : (
          <span className="font-en text-muted-foreground">{row.original.tracking}</span>
        ),
    }),
  ]);

function Board({ title, tab, today }: { title: string; tab: string; today: string }) {
  const actions = useOrderActions();
  const { lists, shipBy, exportB2, parseTracking } = useShipping(today);
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [paste, setPaste] = useState("");
  const [slip, setSlip] = useState<Order[]>([]);
  const rows = lists[tab] ?? [];
  const trackingOf = (order: Order) => drafts[order.no] ?? order.tracking;
  const shippable = lists.ready.filter((order) => trackingOf(order).trim());

  const columns = shippingColumns({
    tab,
    today,
    shipBy,
    trackingOf,
    setTracking: (no, value) => setDrafts((current) => ({ ...current, [no]: value })),
  });

  const shipAll = () => {
    for (const order of shippable) actions.ship(order, trackingOf(order).trim());
    toast.success(text.shipped(shippable.length));
    setDrafts({});
  };

  const importPaste = () => {
    const found = parseTracking(paste);
    const count = Object.keys(found).length;
    if (!count) {
      toast.error(text.importNone);
      return;
    }
    setDrafts((current) => ({ ...current, ...found }));
    setPaste("");
    toast.success(text.imported(count));
  };

  return (
    <Page>
      <PageTitle>{title}</PageTitle>
      <PageActionBar>
        <Button variant="outline" disabled={!rows.length} onClick={() => exportB2(rows)}>
          <DownloadIcon />
          {text.exportB2}
        </Button>
        <Button variant="outline" disabled={!rows.length} onClick={() => setSlip(rows)}>
          <PrinterIcon />
          {text.printSlips}
        </Button>
        {tab === readyTab.id && (
          <Button disabled={!shippable.length} onClick={shipAll}>
            <TruckIcon />
            {text.ship}
          </Button>
        )}
      </PageActionBar>
      <DataTable
        key={tab}
        columns={columns}
        data={rows}
        rowId={(order) => order.no}
        empty={text.empty}
        views={
          <CountTabs
            items={text.tabs.map((item) => ({ ...item, count: lists[item.id]?.length ?? 0 }))}
            value={tab}
            label={adminPage.orders.tabsLabel}
            hrefOf={tabPath}
          />
        }
        selectable={(order) => order.no}
        bulk={(picked) => (
          <>
            <Button variant="outline" size="sm" onClick={() => exportB2(picked)}>
              <DownloadIcon />
              {text.exportB2}
            </Button>
            <Button variant="outline" size="sm" onClick={() => setSlip(picked)}>
              <PrinterIcon />
              {text.printSlips}
            </Button>
          </>
        )}
      />
      {tab === readyTab.id && (
        <PageBlock title={text.importTitle} description={text.importHint}>
          <div className="grid gap-3">
            <Textarea
              className="min-h-24 font-en"
              aria-label={text.importTitle}
              placeholder={newestFirst(lists.ready)
                .slice(0, 2)
                .map((order) => `${order.no},${ordersPage.detail.trackingPlaceholder}`)
                .join("\n")}
              value={paste}
              onChange={(event) => setPaste(event.target.value)}
            />
            <Button
              variant="outline"
              className="justify-self-end"
              disabled={!paste.trim()}
              onClick={importPaste}
            >
              {text.importButton}
            </Button>
          </div>
        </PageBlock>
      )}
      <Slip orders={slip} open={slip.length > 0} onOpenChange={(open) => open || setSlip([])} />
    </Page>
  );
}

export function Shipping({ title, id }: ScreenProps) {
  const now = useNow();
  const tab = id ?? readyTab.id;
  const known = id !== readyTab.id && text.tabs.some((item) => item.id === tab);
  if (!known) return <Navigate to={tabPath(readyTab.id)} replace />;
  return now ? (
    <Board title={title} tab={tab} today={ymd(now)} />
  ) : (
    <Page>
      <PageTitle>{title}</PageTitle>
    </Page>
  );
}
