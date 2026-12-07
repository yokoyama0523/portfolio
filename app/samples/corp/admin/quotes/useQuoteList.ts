import { adminPage, quoteStatuses } from "../../content/admin";
import { quote as form } from "../../content/quote";
import { staff } from "../../content/staff";
import { useQueryList } from "../../hooks/useQueryList";
import { useQueryState } from "../../hooks/useQueryState";
import { startOfToday } from "../../lib/dates";
import type { OfficeData, Quote } from "../../store/office";
import { matches, quoteText, urgencyOf } from "../../store/requests";

export const NO_OWNER = "none";

const ownerKey = (quote: Quote) => quote.owner || NO_OWNER;

const counted = <T>(items: T[], key: (item: T) => string) => {
  const counts = new Map<string, number>();
  for (const item of items) counts.set(key(item), (counts.get(key(item)) ?? 0) + 1);
  return counts;
};

export function useQuoteList(data: OfficeData) {
  const [query, setQuery] = useQueryState("q");
  const [status, setStatus] = useQueryList("status");
  const [owner, setOwner] = useQueryList("owner");
  const [industry, setIndustry] = useQueryList("industry");
  const today = startOfToday();

  const rows = data.quotes
    .filter((quote) => matches(query, quote.client, quoteText(quote)))
    .filter((quote) => !status.length || status.includes(quote.status))
    .filter((quote) => !owner.length || owner.includes(ownerKey(quote)))
    .filter((quote) => !industry.length || industry.includes(quote.client.industry))
    .map((quote) => ({ quote, ...urgencyOf(quote, data.settings, today) }));

  const byStatus = counted(data.quotes, (quote) => quote.status);
  const byOwner = counted(data.quotes, ownerKey);
  const byIndustry = counted(data.quotes, (quote) => quote.client.industry);

  const filtered = Boolean(query || status.length || owner.length || industry.length);

  return {
    rows,
    total: data.quotes.length,
    filtered,
    search: { value: query, onChange: setQuery, label: adminPage.quotes.search },
    clear: () => {
      setQuery("");
      setStatus([]);
      setOwner([]);
      setIndustry([]);
    },
    facets: {
      status: {
        value: status,
        onChange: setStatus,
        options: quoteStatuses.map((item) => ({
          value: item.id,
          label: item.label,
          count: byStatus.get(item.id) ?? 0,
        })),
      },
      owner: {
        value: owner,
        onChange: setOwner,
        options: [
          ...staff.map((member) => ({
            value: member.id,
            label: member.name,
            count: byOwner.get(member.id) ?? 0,
          })),
          {
            value: NO_OWNER,
            label: adminPage.common.unassigned,
            count: byOwner.get(NO_OWNER) ?? 0,
          },
        ],
      },
      industry: {
        value: industry,
        onChange: setIndustry,
        options: form.contact.industry.options.map((item) => ({
          value: item,
          label: item,
          count: byIndustry.get(item) ?? 0,
        })),
      },
    },
  };
}

export type QuoteRow = ReturnType<typeof useQuoteList>["rows"][number];
