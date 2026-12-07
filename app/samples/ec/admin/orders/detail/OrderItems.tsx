import { Link } from "react-router";
import { ordersPage } from "../../../content/office/orders";
import { colorCodes } from "../../../content/office/products";
import { paths } from "../../../content/paths";
import { useOffice } from "../../../store/office/OfficeContext";
import { productById, yen } from "../../../store/pricing";
import type { Order } from "../../../store/types";
import { Thumb } from "../../common/Thumb";
import { PageBlock } from "../../page/PageBlock";

const text = ordersPage.detail;

export function OrderItems({ order }: { order: Order }) {
  const office = useOffice();
  const count = order.items.reduce((sum, item) => sum + item.qty, 0);
  return (
    <PageBlock title={text.items(count)} flush>
      <ul className="divide-y">
        {order.items.map((item) => {
          const code = office.data?.products[item.id]?.code ?? item.id;
          return (
            <li
              key={`${item.id}|${item.color}|${item.size}`}
              className="grid grid-cols-line items-center gap-3 px-6 py-3 text-sm"
            >
              <Thumb id={item.id} color={item.color} className="w-11" />
              <span className="grid min-w-0 gap-0.5">
                <Link
                  className="truncate font-medium underline-offset-4 hover:underline"
                  to={paths.admin("products", "edit", item.id)}
                >
                  {productById[item.id]?.name ?? item.id}
                </Link>
                <span className="text-xs text-muted-foreground">
                  {item.color}　{item.size}
                </span>
                <span className="font-en text-xs text-muted-foreground">
                  {text.sku(`${code}-${colorCodes[item.color] ?? "XX"}-${item.size}`)}
                </span>
              </span>
              <span className="grid justify-items-end gap-0.5">
                <span className="font-en text-xs text-muted-foreground tabular-nums">
                  {text.unit(yen(item.price), item.qty)}
                </span>
                <span className="font-en tabular-nums">{yen(item.price * item.qty)}</span>
              </span>
            </li>
          );
        })}
      </ul>
    </PageBlock>
  );
}
