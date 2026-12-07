import { officeCommon } from "../../../content/office/nav";
import { ordersPage } from "../../../content/office/orders";
import { paths } from "../../../content/paths";
import { yen } from "../../../store/pricing";
import type { Order } from "../../../store/types";
import { OrderStatusBadge } from "../../common/OrderStatusBadge";
import { Panel } from "../../common/Panel";
import { RowLink } from "../../common/RowLink";
import { dateStamp } from "../../stats";
import { DataTable } from "../../table/DataTable";
import { columnsOf } from "../../table/features";

const head = ordersPage.shipping.columns;
const detail = ordersPage.detail;
const [PAGE_SIZE] = officeCommon.pageSizes;

const helper = columnsOf<Order>();
const columns = helper.columns([
  helper.accessor("no", {
    header: head.no,
    cell: ({ getValue }) => (
      <RowLink to={paths.admin("orders", "detail", getValue())}>{getValue()}</RowLink>
    ),
  }),
  helper.accessor("at", {
    header: ordersPage.returns.columns.at,
    enableSorting: true,
    sortDescFirst: true,
    meta: { hideBelow: "md" },
    cell: ({ getValue }) => (
      <span className="font-en text-muted-foreground tabular-nums">{dateStamp(getValue())}</span>
    ),
  }),
  helper.accessor((order) => order.items.reduce((sum, item) => sum + item.qty, 0), {
    id: "items",
    header: head.items,
    meta: { align: "end", hideBelow: "md" },
    cell: ({ getValue }) => ordersPage.shipping.units(getValue()),
  }),
  helper.accessor("total", {
    header: detail.total,
    enableSorting: true,
    meta: { align: "end" },
    cell: ({ getValue }) => <span className="font-en">{yen(getValue())}</span>,
  }),
  helper.accessor("status", {
    header: detail.status,
    cell: ({ getValue }) => <OrderStatusBadge status={getValue()} />,
  }),
]);

type Props = { title: string; orders: Order[]; empty: string };

export function CustomerOrders({ title, orders, empty }: Props) {
  return (
    <Panel title={title} flush>
      <DataTable
        columns={columns}
        data={orders}
        rowId={(order) => order.no}
        empty={empty}
        pageSize={PAGE_SIZE}
        paginate={orders.length > PAGE_SIZE}
      />
    </Panel>
  );
}
