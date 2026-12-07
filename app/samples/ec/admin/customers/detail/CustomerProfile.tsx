import { Progress } from "../../../components/ui/progress";
import { customersPage } from "../../../content/office/customers";
import { yen } from "../../../store/pricing";
import { StatusBadge } from "../../common/StatusBadge";
import { SwitchRow } from "../../common/SwitchRow";
import { PageBlock } from "../../page/PageBlock";
import type { Customer } from "../useCustomer";

const text = customersPage.detail;

function RankPanel({ customer }: { customer: Customer }) {
  const { rank, next, year } = customer;
  if (!rank) return null;
  return (
    <PageBlock title={text.rank}>
      <div className="grid gap-3">
        <p className="flex items-baseline justify-between gap-3">
          <span className="text-base font-medium">{rank.name}</span>
          <span className="font-en text-sm tabular-nums">{yen(year)}</span>
        </p>
        {next && (
          <Progress value={Math.min(100, (year / next.threshold) * 100)} className="h-1.5" />
        )}
        <p className="text-xs text-muted-foreground">
          {next ? text.toNext(next.name, yen(next.threshold - year)) : text.top}
        </p>
      </div>
    </PageBlock>
  );
}

export function CustomerProfile({ customer }: { customer: Customer }) {
  const { user } = customer;
  return (
    <>
      <RankPanel customer={customer} />
      <PageBlock title={text.contact}>
        <div className="grid gap-4">
          <dl className="grid gap-3 text-sm">
            <div className="grid gap-0.5">
              <dt className="text-xs text-muted-foreground">{text.email}</dt>
              <dd className="font-en break-all">{customer.email}</dd>
            </div>
            <div className="grid gap-0.5">
              <dt className="text-xs text-muted-foreground">{text.tel}</dt>
              <dd className="font-en">{customer.tel || text.none}</dd>
            </div>
          </dl>
          {user && (
            <div className="border-t pt-4">
              <SwitchRow
                checked={user.news}
                label={text.news}
                hint={user.news ? text.newsOn : text.newsOff}
                onChange={customer.setNews}
              />
            </div>
          )}
        </div>
      </PageBlock>
      <PageBlock title={text.addresses}>
        {customer.addresses.length ? (
          <ul className="grid gap-4">
            {customer.addresses.map((address) => (
              <li key={`${address.zip}${address.addr1}`} className="grid gap-1.5 text-sm">
                {address.main && user && (
                  <StatusBadge className="justify-self-start">{text.main}</StatusBadge>
                )}
                <address className="leading-relaxed not-italic">
                  {address.name}
                  <br />〒{address.zip} {address.pref}
                  {address.addr1} {address.addr2}
                </address>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-muted-foreground">{text.noAddress}</p>
        )}
      </PageBlock>
    </>
  );
}
