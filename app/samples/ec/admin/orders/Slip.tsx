import { PrinterIcon } from "lucide-react";
import { Button } from "../../components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../../components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../components/ui/table";
import { ordersPage } from "../../content/office/orders";
import { longDate } from "../../store/dates";
import { useOffice } from "../../store/office/OfficeContext";
import { productById, yen } from "../../store/pricing";
import type { Order } from "../../store/types";
import { OrderAmounts } from "./OrderAmounts";
import { taxIn } from "./payment";

const text = ordersPage.slip;
const columns = text.columns;

type Props = { orders: Order[]; open: boolean; onOpenChange: (open: boolean) => void };

function Sheet({ order }: { order: Order }) {
  const office = useOffice();
  const profile = office.data?.profile ?? {};
  return (
    <article className="break-after-page border-t py-8 text-sm leading-relaxed first:border-t-0 first:pt-2 last:break-after-auto print:border-t-0">
      <header className="flex items-start justify-between gap-6 border-b border-foreground pb-5">
        <div>
          <h3 className="text-lg font-semibold tracking-10">{text.title}</h3>
          <p className="mt-4 text-base">{text.to(order.name)}</p>
        </div>
        <div className="text-right">
          <p className="font-display text-22 tracking-20 opsz-28">{profile.storeName}</p>
          <p className="mt-1.5 text-xs text-muted-foreground">
            {profile.company}
            <br />〒{profile.zip} {profile.address}
            <br />
            {profile.tel}　{profile.email}
          </p>
        </div>
      </header>
      <p className="mt-5">{text.lead}</p>
      <dl className="mt-4 grid grid-cols-detail gap-y-1">
        <dt className="text-muted-foreground">{text.no}</dt>
        <dd className="font-en">{order.no}</dd>
        <dt className="text-muted-foreground">{text.date}</dt>
        <dd>{longDate(new Date(order.at))}</dd>
      </dl>
      <Table className="mt-5">
        <TableHeader>
          <TableRow>
            <TableHead>{columns.item}</TableHead>
            <TableHead>{columns.option}</TableHead>
            <TableHead className="text-right">{columns.qty}</TableHead>
            <TableHead className="text-right">{columns.price}</TableHead>
            <TableHead className="text-right">{columns.amount}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {order.items.map((item) => (
            <TableRow key={`${item.id}|${item.color}|${item.size}`}>
              <TableCell className="font-en">{productById[item.id]?.name ?? item.id}</TableCell>
              <TableCell>
                {item.color}　{item.size}
              </TableCell>
              <TableCell className="text-right tabular-nums">{item.qty}</TableCell>
              <TableCell className="text-right font-en tabular-nums">{yen(item.price)}</TableCell>
              <TableCell className="text-right font-en tabular-nums">
                {yen(item.price * item.qty)}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <div className="mt-4 ml-auto grid w-64 max-w-full gap-1">
        <OrderAmounts order={order} />
        <p className="text-right text-xs text-muted-foreground">
          {ordersPage.detail.tax(yen(taxIn(order.total, office.data?.tax.rate)))}
        </p>
      </div>
      <p className="mt-8 border-t pt-4 text-xs text-muted-foreground">{text.note}</p>
    </article>
  );
}

export function Slip({ orders, open, onOpenChange }: Props) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        data-print-sheet
        showCloseButton={false}
        className="max-h-modal grid-rows-sheet gap-0 p-0 sm:max-w-sheet print:static print:max-h-none print:max-w-none print:translate-none print:border-0 print:shadow-none"
      >
        <DialogHeader className="border-b px-6 py-4 print:hidden">
          <DialogTitle>{text.title}</DialogTitle>
          <DialogDescription className="sr-only">{text.lead}</DialogDescription>
        </DialogHeader>
        <div className="overflow-y-auto px-6 print:overflow-visible print:px-0">
          {orders.map((order) => (
            <Sheet key={order.no} order={order} />
          ))}
        </div>
        <DialogFooter className="border-t px-6 py-4 print:hidden">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            {text.close}
          </Button>
          <Button onClick={() => window.print()}>
            <PrinterIcon />
            {text.print}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
