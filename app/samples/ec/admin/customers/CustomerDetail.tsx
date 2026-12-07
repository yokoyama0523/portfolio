import { MailIcon, PlusIcon } from "lucide-react";
import { Link } from "react-router";
import { Avatar, AvatarFallback } from "../../components/ui/avatar";
import { Button } from "../../components/ui/button";
import { customersPage } from "../../content/office/customers";
import { ordersPage } from "../../content/office/orders";
import { paths } from "../../content/paths";
import { yen } from "../../store/pricing";
import { EmptyState } from "../common/EmptyState";
import { StatusBadge } from "../common/StatusBadge";
import { Page } from "../page/Page";
import { PageActionBar } from "../page/PageActionBar";
import { PageBlock } from "../page/PageBlock";
import { PageDescription } from "../page/PageDescription";
import { PageLayout } from "../page/PageLayout";
import { PageTitle } from "../page/PageTitle";
import type { ScreenProps } from "../screens";
import { dateStamp, initialOf } from "../stats";
import { useNow } from "../useNow";
import { CustomerActivity } from "./detail/CustomerActivity";
import { CustomerOrders } from "./detail/CustomerOrders";
import { CustomerProfile } from "./detail/CustomerProfile";
import { NotesPanel } from "./detail/NotesPanel";
import { useCustomer } from "./useCustomer";

const text = customersPage.detail;

function Detail({ email, now }: { email: string; now: Date }) {
  const customer = useCustomer(email, now);
  const { user, rank, stats } = customer;

  if (!customer.found)
    return (
      <Page>
        <PageTitle>{text.back}</PageTitle>
        <EmptyState
          title={text.notFound}
          action={
            <Button variant="outline" asChild>
              <Link to={paths.admin("customers")}>{text.back}</Link>
            </Button>
          }
        />
      </Page>
    );

  const joined = user
    ? text.since(user.since.replace(/-/g, "/"))
    : customer.first && text.guestSince(dateStamp(customer.first.at));

  const summary = [
    { term: text.stats.total, detail: yen(stats.total) },
    { term: text.stats.orders, detail: text.times(stats.count) },
    { term: text.stats.average, detail: yen(stats.average) },
    { term: text.stats.last, detail: stats.last ? dateStamp(stats.last) : text.none },
  ];

  return (
    <Page>
      <PageTitle>
        <Avatar className="size-9">
          <AvatarFallback className="bg-primary text-base text-primary-foreground">
            {initialOf(customer.name)}
          </AvatarFallback>
        </Avatar>
        {customer.name}
        {rank && (
          <StatusBadge tone={rank.id === "black" ? "ink" : "neutral"}>{rank.name}</StatusBadge>
        )}
        {!user && <StatusBadge>{ordersPage.detail.guest}</StatusBadge>}
      </PageTitle>
      <PageDescription>{[user?.kana, joined].filter(Boolean).join("　")}</PageDescription>
      <PageActionBar>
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
      </PageActionBar>
      <PageLayout>
        <PageBlock column="main" layout="bare">
          <div className="space-y-4">
            <CustomerOrders title={text.orders} orders={customer.orders} empty={text.noOrders} />
            <CustomerActivity customer={customer} />
          </div>
        </PageBlock>
        <PageBlock column="side" title={text.summary}>
          <dl className="grid grid-cols-two gap-x-3 gap-y-2 text-sm">
            {summary.map((item) => (
              <div key={item.term} className="contents">
                <dt className="text-muted-foreground">{item.term}</dt>
                <dd className="text-right font-en tabular-nums">{item.detail}</dd>
              </div>
            ))}
          </dl>
        </PageBlock>
        <PageBlock column="side" layout="bare">
          <div className="space-y-4">
            <CustomerProfile customer={customer} />
            <NotesPanel email={email} />
          </div>
        </PageBlock>
      </PageLayout>
    </Page>
  );
}

export function CustomerDetail({ id = "" }: ScreenProps) {
  const now = useNow();
  return now ? <Detail email={id} now={now} /> : null;
}
