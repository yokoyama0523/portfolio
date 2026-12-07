import { Link } from "react-router";
import { customersPage } from "../../../content/office/customers";
import { ordersPage } from "../../../content/office/orders";
import { paths } from "../../../content/paths";
import { StatusBadge } from "../../common/StatusBadge";
import { returnTone } from "../../orders/returnTone";
import { PageBlock } from "../../page/PageBlock";
import { dateStamp } from "../../stats";
import { inquiryTone } from "../inquiryTone";
import type { Customer } from "../useCustomer";

const text = customersPage.detail;

export function CustomerActivity({ customer }: { customer: Customer }) {
  return (
    <>
      {customer.returns.length > 0 && (
        <PageBlock title={text.returns}>
          <ul className="grid gap-2.5">
            {customer.returns.map((item) => (
              <li key={item.id} className="flex flex-wrap items-center gap-3 text-sm">
                <Link
                  className="font-en underline-offset-4 hover:underline"
                  to={paths.admin("orders", "returns", item.id)}
                >
                  {item.id}
                </Link>
                <span>{ordersPage.returns.kinds[item.kind]}</span>
                <span className="font-en text-xs text-muted-foreground">{dateStamp(item.at)}</span>
                <StatusBadge tone={returnTone[item.status]}>
                  {ordersPage.returns.status[item.status]}
                </StatusBadge>
              </li>
            ))}
          </ul>
        </PageBlock>
      )}
      <PageBlock title={text.inquiries}>
        {customer.inquiries.length ? (
          <ul className="grid gap-2.5">
            {customer.inquiries.map((item) => (
              <li key={item.id} className="flex flex-wrap items-center gap-3 text-sm">
                <Link
                  className="underline-offset-4 hover:underline"
                  to={paths.admin("customers", "inquiries", item.id)}
                >
                  {item.subject}
                </Link>
                <span className="font-en text-xs text-muted-foreground">{dateStamp(item.at)}</span>
                <StatusBadge tone={inquiryTone[item.status]}>
                  {customersPage.inquiries.status[item.status]}
                </StatusBadge>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-muted-foreground">{text.noInquiries}</p>
        )}
      </PageBlock>
    </>
  );
}
