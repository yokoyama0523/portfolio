import { MailIcon, PlusIcon } from "lucide-react";
import { Link } from "react-router";
import { Avatar, AvatarFallback } from "../../components/ui/avatar";
import { Button } from "../../components/ui/button";
import { customersPage } from "../../content/office/customers";
import { ordersPage } from "../../content/office/orders";
import { paths } from "../../content/paths";
import { yen } from "../../store/pricing";
import { EmptyState } from "../common/EmptyState";
import { KpiCard } from "../common/KpiCard";
import { KpiGrid } from "../common/KpiGrid";
import { PageHeader } from "../common/PageHeader";
import { StatusBadge } from "../common/StatusBadge";
import type { ScreenProps } from "../screens";
import { dateStamp, initialOf } from "../stats";
import { useNow } from "../useNow";
import { CustomerActivity } from "./detail/CustomerActivity";
import { CustomerOrders } from "./detail/CustomerOrders";
import { CustomerProfile } from "./detail/CustomerProfile";
import { NotesPanel } from "./detail/NotesPanel";
import { useCustomer } from "./useCustomer";

const text = customersPage.detail;
const back = { to: paths.admin("customers"), label: text.back };

function Detail({ email, now }: { email: string; now: Date }) {
  const customer = useCustomer(email, now);
  const { user, rank, stats } = customer;

  if (!customer.found)
    return (
      <EmptyState
        title={text.notFound}
        action={
          <Button variant="outline" asChild>
            <Link to={back.to}>{back.label}</Link>
          </Button>
        }
      />
    );

  const joined = user
    ? text.since(user.since.replace(/-/g, "/"))
    : customer.first && text.guestSince(dateStamp(customer.first.at));

  return (
    <>
      <PageHeader
        back={back}
        title={
          <span className="flex items-center gap-3">
            <Avatar className="size-9">
              <AvatarFallback className="bg-primary text-primary-foreground">
                {initialOf(customer.name)}
              </AvatarFallback>
            </Avatar>
            {customer.name}
          </span>
        }
        meta={
          <>
            {rank && (
              <StatusBadge tone={rank.id === "black" ? "ink" : "neutral"}>{rank.name}</StatusBadge>
            )}
            {!user && <StatusBadge>{ordersPage.detail.guest}</StatusBadge>}
          </>
        }
        description={[user?.kana, joined].filter(Boolean).join("　")}
        actions={
          <>
            <Button variant="outline" asChild>
              <a href={`mailto:${email}`}>
                <MailIcon />
                {text.mail}
              </a>
            </Button>
            <Button asChild>
              <Link to={paths.admin("orders", "new", email)}>
                <PlusIcon />
                {text.newOrder}
              </Link>
            </Button>
          </>
        }
      />
      <KpiGrid>
        <KpiCard label={text.stats.total} value={yen(stats.total)} />
        <KpiCard label={text.stats.orders} value={text.times(stats.count)} />
        <KpiCard label={text.stats.average} value={yen(stats.average)} />
        <KpiCard label={text.stats.last} value={stats.last ? dateStamp(stats.last) : text.none} />
      </KpiGrid>
      <div className="grid grid-cols-page items-start gap-4 max-xl:grid-cols-one">
        <div className="grid gap-4">
          <CustomerOrders title={text.orders} orders={customer.orders} empty={text.noOrders} />
          <CustomerActivity customer={customer} />
        </div>
        <div className="grid gap-4">
          <CustomerProfile customer={customer} />
          <NotesPanel email={email} />
        </div>
      </div>
    </>
  );
}

export function CustomerDetail({ id = "" }: ScreenProps) {
  const now = useNow();
  return now ? <Detail email={id} now={now} /> : null;
}
