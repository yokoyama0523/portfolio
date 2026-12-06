import { Link } from "react-router";
import { marketingPage, segmentRules } from "../../content/office/marketing";
import { paths } from "../../content/paths";
import { membersOf, segmentMembers } from "../../store/office/segments";
import { useShop } from "../../store/ShopContext";
import { DownloadIcon } from "../Icons";
import { download, Lead, Panel, ratio, useNow } from "../kit";
import { ordersCsv } from "../stats";
import { mute, quiet, secondary, tableBase, tableWrap, td, tdRight, th, thRight } from "../ui";

const text = marketingPage.segments;
const c = text.columns;

export function Segments() {
  const { users, orders } = useShop();
  const now = useNow() ?? new Date();
  const members = membersOf(users, orders.all);
  return (
    <>
      <Lead>{text.lead}</Lead>
      <Panel flush>
        <div className={tableWrap}>
          <table className={tableBase}>
            <thead>
              <tr>
                <th className={th}>{c.name}</th>
                <th className={th}>{c.rule}</th>
                <th className={thRight}>{c.count}</th>
                <th className={thRight}>{c.share}</th>
                <th className={th}>
                  <span className="sr-only">{text.send}</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {segmentRules.map((rule) => {
                const list = segmentMembers(members, rule.id, now);
                return (
                  <tr key={rule.id}>
                    <td className={`${td} whitespace-nowrap`}>{rule.name}</td>
                    <td className={`${td} text-mute`}>{rule.rule}</td>
                    <td className={tdRight}>{text.people(list.length)}</td>
                    <td className={tdRight}>{ratio(list.length, members.length)}</td>
                    <td className={`${td} whitespace-nowrap`}>
                      <span className="flex justify-end gap-3">
                        <button
                          type="button"
                          className={quiet}
                          aria-label={`${rule.name} ${text.csv}`}
                          onClick={() =>
                            download(
                              `segment-${rule.id}.csv`,
                              ordersCsv(
                                text.csvHead,
                                list.map((member) => [
                                  member.user.name,
                                  member.user.kana,
                                  member.email,
                                  member.user.since,
                                  member.user.news ? text.subscribed.yes : text.subscribed.no,
                                ]),
                              ),
                            )
                          }
                        >
                          <DownloadIcon className="size-3.5" />
                          <span className="max-md:sr-only">{text.csv}</span>
                        </button>
                        <Link
                          className={`${secondary} h-8 px-3`}
                          to={paths.admin("marketing", "", `edit=new&segment=${rule.id}`)}
                        >
                          {text.send}
                        </Link>
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Panel>
      <p className={`${mute} mt-3`}>{text.total(members.length)}</p>
    </>
  );
}
