import { SendIcon } from "lucide-react";
import { Link } from "react-router";
import { toast } from "sonner";
import { Button } from "../../components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "../../components/ui/popover";
import { productsPage } from "../../content/office/products";
import { paths } from "../../content/paths";
import { productById } from "../../store/pricing";
import { useShop } from "../../store/ShopContext";
import type { User } from "../../store/types";
import { PageHeader } from "../common/PageHeader";
import { Panel } from "../common/Panel";
import { StatusBadge } from "../common/StatusBadge";
import { Thumb } from "../common/Thumb";
import type { ScreenProps } from "../screens";
import { dateStamp } from "../stats";
import { DataTable } from "../table/DataTable";
import { columnsOf } from "../table/features";
import { type RestockGroup, useRestock } from "./useRestock";

const text = productsPage.restock;
const head = text.columns;

function Requesters({ group, users }: { group: RestockGroup; users: Record<string, User> }) {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="sm" className="font-en tabular-nums">
          {text.people(group.waiting)}
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="grid gap-2">
        <p className="text-xs font-medium text-muted-foreground">{text.requesters}</p>
        <ul className="grid gap-1.5 text-sm">
          {group.list.map((item) => (
            <li key={item.id} className="flex justify-between gap-3">
              <Link
                className="underline-offset-4 hover:underline"
                to={paths.admin("customers", "detail", item.email)}
              >
                {users[item.email]?.name ?? item.email}
              </Link>
              <span className="font-en text-xs text-muted-foreground">{dateStamp(item.at)}</span>
            </li>
          ))}
        </ul>
      </PopoverContent>
    </Popover>
  );
}

const helper = columnsOf<RestockGroup>();
const restockColumns = (users: Record<string, User>, notify: (group: RestockGroup) => void) =>
  helper.columns([
    helper.accessor((group) => productById[group.first.productId]?.name ?? group.first.productId, {
      id: "product",
      header: head.product,
      enableSorting: true,
      cell: ({ row, getValue }) => (
        <span className="flex items-center gap-3">
          <Thumb id={row.original.first.productId} color={row.original.first.color} />
          <Link
            className="font-medium whitespace-nowrap underline-offset-4 hover:underline"
            to={paths.admin("products", "edit", row.original.first.productId)}
          >
            {getValue()}
          </Link>
        </span>
      ),
    }),
    helper.display({
      id: "option",
      header: head.option,
      cell: ({ row }) => (
        <span className="whitespace-nowrap">
          {row.original.first.color}　{row.original.first.size}
        </span>
      ),
    }),
    helper.accessor("waiting", {
      header: head.requests,
      enableSorting: true,
      sortDescFirst: true,
      meta: { align: "end" },
      cell: ({ row }) => <Requesters group={row.original} users={users} />,
    }),
    helper.accessor("left", {
      header: head.stock,
      enableSorting: true,
      meta: { align: "end", hideBelow: "xl" },
      cell: ({ getValue }) =>
        getValue() === 0 ? (
          <StatusBadge tone="sale">0</StatusBadge>
        ) : (
          <span className="font-en">{getValue()}</span>
        ),
    }),
    helper.accessor("last", {
      header: head.last,
      enableSorting: true,
      sortDescFirst: true,
      meta: { hideBelow: "xl" },
      cell: ({ getValue }) => (
        <span className="font-en whitespace-nowrap text-muted-foreground tabular-nums">
          {dateStamp(getValue())}
        </span>
      ),
    }),
    helper.display({
      id: "action",
      header: () => <span className="sr-only">{text.notify}</span>,
      meta: { align: "end" },
      cell: ({ row }) => {
        const group = row.original;
        if (group.waiting === 0) return <StatusBadge tone="ok">{text.sent}</StatusBadge>;
        if (group.left === 0)
          return <span className="text-xs text-muted-foreground">{text.waitStock}</span>;
        return (
          <Button size="sm" onClick={() => notify(group)}>
            <SendIcon />
            {text.notify}
          </Button>
        );
      },
    }),
  ]);

export function Restock({ title }: ScreenProps) {
  const { users } = useShop();
  const { groups, notify } = useRestock();
  const send = (group: RestockGroup) => {
    notify(group.key);
    toast.success(text.notified(group.waiting));
  };
  return (
    <>
      <PageHeader title={title} description={text.lead} />
      <Panel flush>
        <DataTable
          columns={restockColumns(users, send)}
          data={groups}
          rowId={(group) => group.key}
          empty={text.empty}
        />
      </Panel>
    </>
  );
}
