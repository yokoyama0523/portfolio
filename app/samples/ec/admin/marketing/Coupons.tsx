import { PlusIcon } from "lucide-react";
import { useState } from "react";
import { Button } from "../../components/ui/button";
import { marketingPage } from "../../content/office/marketing";
import { yen } from "../../store/pricing";
import type { Coupon } from "../../store/types";
import { CountTabs } from "../common/CountTabs";
import { StatusBadge } from "../common/StatusBadge";
import { Page } from "../page/Page";
import { PageActionBar } from "../page/PageActionBar";
import { PageTitle } from "../page/PageTitle";
import type { ScreenProps } from "../screens";
import { DataTable } from "../table/DataTable";
import { columnsOf } from "../table/features";
import { useNow } from "../useNow";
import { useQueryState } from "../useQueryState";
import { CouponDialog } from "./coupon/CouponDialog";
import {
  blankCoupon,
  type CouponRow,
  couponTone,
  effectOf,
  rulesOf,
  useCoupons,
} from "./useCoupons";

const text = marketingPage.coupons;
const head = text.columns;
const ALL = "all";
const slash = (day: string) => day.replace(/-/g, "/");

type Editing = { coupon?: Coupon } | null;

const helper = columnsOf<CouponRow>();
const couponColumns = (edit: (coupon: Coupon) => void) =>
  helper.columns([
    helper.accessor((row) => row.coupon.code, {
      id: "code",
      header: head.code,
      enableSorting: true,
      cell: ({ row, getValue }) => (
        <Button
          variant="link"
          className="h-auto p-0 font-en tracking-4 after:absolute after:inset-0"
          onClick={() => edit(row.original.coupon)}
        >
          {getValue()}
        </Button>
      ),
    }),
    helper.accessor((row) => row.coupon.name, {
      id: "name",
      header: head.name,
      meta: { wrap: true },
      cell: ({ row, getValue }) => (
        <span className="grid min-w-32">
          {getValue()}
          <span className="text-xs text-muted-foreground">{effectOf(row.original.coupon)}</span>
        </span>
      ),
    }),
    helper.display({
      id: "rule",
      header: head.rule,
      meta: { wrap: true, hideBelow: "xl" },
      cell: ({ row }) => (
        <span className="block min-w-40 text-muted-foreground">{rulesOf(row.original.coupon)}</span>
      ),
    }),
    helper.accessor((row) => row.coupon.starts, {
      id: "period",
      header: head.period,
      enableSorting: true,
      meta: { wrap: true, hideBelow: "md" },
      cell: ({ row }) => (
        <span className="font-en text-muted-foreground tabular-nums">
          {text.period(slash(row.original.coupon.starts), slash(row.original.coupon.ends))}
        </span>
      ),
    }),
    helper.accessor("uses", {
      header: head.used,
      enableSorting: true,
      meta: { align: "end", hideBelow: "md" },
      cell: ({ row }) => text.used(row.original.uses, row.original.coupon.limit),
    }),
    helper.accessor("discount", {
      header: head.discount,
      enableSorting: true,
      meta: { align: "end", hideBelow: "xl" },
      cell: ({ getValue }) => <span className="font-en">{yen(getValue())}</span>,
    }),
    helper.accessor("state", {
      header: head.status,
      cell: ({ getValue }) => (
        <StatusBadge tone={couponTone[getValue()]}>{text.status[getValue()]}</StatusBadge>
      ),
    }),
  ]);

function Board({ title, now }: { title: string; now: Date }) {
  const { rows, ordersWith, save } = useCoupons(now);
  const [status, setStatus] = useQueryState("status");
  const [editing, setEditing] = useState<Editing>(null);
  const shown = rows.filter((row) => !status || row.state === status);
  const tabs = text.tabs.map((item) => ({
    id: item.id || ALL,
    label: item.label,
    count: rows.filter((row) => !item.id || row.state === item.id).length,
  }));

  return (
    <Page>
      <PageTitle>{title}</PageTitle>
      <PageActionBar>
        <Button onClick={() => setEditing({})}>
          <PlusIcon />
          {text.create}
        </Button>
      </PageActionBar>
      <DataTable
        columns={couponColumns((coupon) => setEditing({ coupon }))}
        data={shown}
        rowId={(row) => row.coupon.code}
        empty={text.empty}
        views={
          <CountTabs
            items={tabs}
            value={status || ALL}
            label={text.lead}
            onChange={(id) => setStatus(id === ALL ? "" : id)}
          />
        }
      />
      {editing && (
        <CouponDialog
          key={editing.coupon?.code ?? "new"}
          coupon={editing.coupon}
          blank={blankCoupon(now)}
          used={editing.coupon ? ordersWith(editing.coupon.code) : []}
          onSave={save}
          onClose={() => setEditing(null)}
        />
      )}
    </Page>
  );
}

export function Coupons({ title }: ScreenProps) {
  const now = useNow();
  return now ? (
    <Board title={title} now={now} />
  ) : (
    <Page>
      <PageTitle>{title}</PageTitle>
    </Page>
  );
}
