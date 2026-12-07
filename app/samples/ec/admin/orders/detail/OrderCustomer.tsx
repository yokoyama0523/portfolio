import type { ReactNode } from "react";
import { Link } from "react-router";
import { Badge } from "../../../components/ui/badge";
import { ordersPage } from "../../../content/office/orders";
import { orderStatus } from "../../../content/orderStatus";
import { paths } from "../../../content/paths";
import { useOffice } from "../../../store/office/OfficeContext";
import { useShop } from "../../../store/ShopContext";
import type { Order } from "../../../store/types";
import { Person } from "../../common/Person";
import { PageBlock } from "../../page/PageBlock";

const text = ordersPage.detail;

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-1.5 border-t pt-4 text-sm">
      <h3 className="text-xs font-medium text-muted-foreground">{title}</h3>
      {children}
    </section>
  );
}

export function OrderCustomer({ order }: { order: Order }) {
  const { users, orders } = useShop();
  const office = useOffice();
  const member = users[order.email];
  const count = orders.all.filter(
    (item) => item.email === order.email && item.status !== orderStatus.cancelled,
  ).length;
  const tags = office.data?.notes[order.email]?.tags ?? [];
  const address = order.addr;
  const sub = `${member ? text.member : text.guest}　${text.orders(count)}`;

  return (
    <PageBlock title={text.customer}>
      <div className="grid gap-4">
        {member ? (
          <Link
            className="rounded-md underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            to={paths.admin("customers", "detail", order.email)}
          >
            <Person name={order.name} sub={sub} />
          </Link>
        ) : (
          <Person name={order.name} sub={sub} />
        )}
        {tags.length > 0 && (
          <p className="flex flex-wrap gap-1.5">
            {tags.map((tag) => (
              <Badge key={tag} variant="secondary">
                {tag}
              </Badge>
            ))}
          </p>
        )}
        <Block title={text.contact}>
          <p className="grid gap-0.5">
            <span className="font-en break-all">{order.email}</span>
            <span className="font-en">{address.tel}</span>
          </p>
        </Block>
        <Block title={text.address}>
          <address className="leading-relaxed not-italic">
            {address.name}
            <br />〒{address.zip}
            <br />
            {address.pref}
            {address.addr1}
            {address.addr2 && (
              <>
                <br />
                {address.addr2}
              </>
            )}
          </address>
          {order.giftWrap && <p className="text-muted-foreground">{text.gift}</p>}
        </Block>
        <Block title={text.billing}>
          <p className="text-muted-foreground">{text.sameAsShipping}</p>
        </Block>
      </div>
    </PageBlock>
  );
}
