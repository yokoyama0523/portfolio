import { Link } from "react-router";
import { customersPage } from "../../content/office/customers";
import { paths } from "../../content/paths";
import { CountTabs } from "../common/CountTabs";
import { EmptyState } from "../common/EmptyState";
import { StatusBadge } from "../common/StatusBadge";
import { Page } from "../page/Page";
import { PageBlock } from "../page/PageBlock";
import { PageTitle } from "../page/PageTitle";
import type { ScreenProps } from "../screens";
import { timeStamp } from "../stats";
import { useQueryState } from "../useQueryState";
import { InquiryThread } from "./InquiryThread";
import { inquiryTone } from "./inquiryTone";
import { lastActivity, useInquiries } from "./useInquiries";

const text = customersPage.inquiries;
const ALL = "all";
const [firstTab] = text.tabs;

export function Inquiries({ title, id }: ScreenProps) {
  const { all } = useInquiries();
  const [status, setStatus] = useQueryState("status");
  const active = status || (id ? ALL : firstTab.id);
  const rows = all.filter((item) => active === ALL || item.status === active);
  const selected = all.find((item) => item.id === id) ?? rows[0];
  const tabs = text.tabs.map((item) => ({
    id: item.id || ALL,
    label: item.label,
    count: all.filter((entry) => !item.id || entry.status === item.id).length,
  }));

  return (
    <Page>
      <PageTitle>{title}</PageTitle>
      <div className="grid grid-cols-inbox items-start gap-4 max-lg:grid-cols-one">
        <PageBlock flush className="gap-0 py-0">
          <div className="border-b border-border/50 p-3">
            <CountTabs items={tabs} value={active} label={title} onChange={setStatus} fill />
          </div>
          {rows.length ? (
            <ul className="divide-y">
              {rows.map((item) => {
                const last = item.messages.at(-1);
                return (
                  <li key={item.id}>
                    <Link
                      to={paths.admin(
                        "customers",
                        "inquiries",
                        item.id,
                        status ? `status=${status}` : "",
                      )}
                      aria-current={selected?.id === item.id ? "true" : undefined}
                      className="grid gap-1 px-4 py-3 text-sm transition-colors hover:bg-muted/50 focus-visible:bg-muted/50 focus-visible:outline-none current:bg-muted"
                    >
                      <span className="flex items-center justify-between gap-2">
                        <span className="truncate font-medium">{item.name}</span>
                        <span className="shrink-0 font-en text-xs text-muted-foreground">
                          {timeStamp(lastActivity(item)).slice(5)}
                        </span>
                      </span>
                      <span className="truncate">{item.subject}</span>
                      <span className="flex min-w-0 items-center gap-2">
                        <StatusBadge tone={inquiryTone[item.status]}>
                          {text.status[item.status]}
                        </StatusBadge>
                        <span className="truncate text-xs text-muted-foreground">{last?.body}</span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="px-4 py-10 text-center text-sm text-muted-foreground">{text.empty}</p>
          )}
        </PageBlock>
        {selected ? (
          <InquiryThread key={selected.id} inquiry={selected} />
        ) : (
          <EmptyState title={text.pick} />
        )}
      </div>
    </Page>
  );
}
