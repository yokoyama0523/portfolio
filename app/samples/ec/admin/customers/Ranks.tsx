import { customersPage } from "../../content/office/customers";
import { useOffice } from "../../store/office/OfficeContext";
import type { Rank } from "../../store/office/types";
import { yen } from "../../store/pricing";
import { useShop } from "../../store/ShopContext";
import { useToast } from "../../ui/ToastContext";
import { BarList, Lead, Panel, SaveBar, useDraft, useNow } from "../kit";
import { control, mute, tableBase, tableWrap, td, tdRight, th, thRight } from "../ui";
import { rankOf, yearTotals } from "./rank";

const text = customersPage.ranks;
const c = text.columns;

export function Ranks() {
  const office = useOffice();
  const { users, orders } = useShop();
  const toast = useToast();
  const now = useNow() ?? new Date();
  const source = office.data?.ranks ?? [];
  const { draft, setDraft, dirty, reset } = useDraft(source);
  const totals = yearTotals(orders.all, now);
  const members = Object.keys(users);
  const counts: Record<string, number> = Object.fromEntries(draft.map((rank) => [rank.id, 0]));
  for (const email of members) {
    const rank = rankOf(draft, totals[email] ?? 0);
    if (rank) counts[rank.id] += 1;
  }
  const buyers = members.filter((email) => (totals[email] ?? 0) > 0);
  const buyerCounts = draft.map((rank) => ({
    rank,
    count: buyers.filter((email) => rankOf(draft, totals[email] ?? 0)?.id === rank.id).length,
  }));
  const change = (id: string, changes: Partial<Rank>) =>
    setDraft(draft.map((rank) => (rank.id === id ? { ...rank, ...changes } : rank)));

  return (
    <>
      <Lead>{text.lead}</Lead>
      <Panel flush>
        <div className={tableWrap}>
          <table className={tableBase}>
            <thead>
              <tr>
                <th className={th}>{c.name}</th>
                <th className={th}>{c.threshold}</th>
                <th className={th}>{c.perks}</th>
                <th className={thRight}>{c.members}</th>
              </tr>
            </thead>
            <tbody>
              {draft.map((rank, index) => (
                <tr key={rank.id}>
                  <td className={td}>
                    <input
                      className={`${control} w-28`}
                      aria-label={c.name}
                      value={rank.name}
                      onChange={(event) => change(rank.id, { name: event.target.value })}
                    />
                  </td>
                  <td className={`${td} whitespace-nowrap`}>
                    {index === 0 ? (
                      <span className={mute}>{text.anyone}</span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <input
                          className={`${control} w-32 text-right font-en tabular-nums`}
                          type="number"
                          min={0}
                          step={10000}
                          aria-label={`${rank.name} ${c.threshold}`}
                          value={rank.threshold}
                          onChange={(event) =>
                            change(rank.id, { threshold: Number(event.target.value) || 0 })
                          }
                        />
                        <span className={mute}>{text.from(yen(rank.threshold))}</span>
                      </span>
                    )}
                  </td>
                  <td className={td}>
                    <input
                      className={`${control} w-full min-w-60`}
                      aria-label={`${rank.name} ${c.perks}`}
                      value={rank.perks}
                      onChange={(event) => change(rank.id, { perks: event.target.value })}
                    />
                  </td>
                  <td className={tdRight}>{text.people(counts[rank.id] ?? 0)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
      <Panel className="mt-4" title={text.share}>
        <BarList
          rows={buyerCounts.map(({ rank, count }) => ({
            id: rank.id,
            label: rank.name,
            value: count,
            display: text.people(count),
          }))}
        />
      </Panel>
      <SaveBar
        dirty={dirty}
        onDiscard={reset}
        onSave={() => {
          office.update("ranks", () => draft);
          toast(text.saved);
        }}
      />
    </>
  );
}
