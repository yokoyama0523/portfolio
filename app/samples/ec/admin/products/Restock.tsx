import { Fragment, useState } from "react";
import { Link } from "react-router";
import { image } from "../../assets";
import { Img } from "../../components/Img";
import { productsPage } from "../../content/office/products";
import { paths } from "../../content/paths";
import { useOffice } from "../../store/office/OfficeContext";
import { productById } from "../../store/pricing";
import { useShop } from "../../store/ShopContext";
import { useToast } from "../../ui/ToastContext";
import { Badge, Lead, Panel } from "../kit";
import { dateStamp } from "../stats";
import {
  empty,
  mute,
  primary,
  quiet,
  tableBase,
  tableWrap,
  td,
  tdRight,
  th,
  thRight,
  thumb,
} from "../ui";

const text = productsPage.restock;
const c = text.columns;

export function Restock() {
  const office = useOffice();
  const { stock, users } = useShop();
  const toast = useToast();
  const [open, setOpen] = useState<string | null>(null);
  const requests = office.data?.restock ?? [];
  const byKey = new Map<string, typeof requests>();
  for (const item of requests) {
    const key = `${item.productId}|${item.color}|${item.size}`;
    byKey.set(key, [...(byKey.get(key) ?? []), item]);
  }
  const groups = [...byKey.values()]
    .map((list) => ({
      key: `${list[0].productId}|${list[0].color}|${list[0].size}`,
      first: list[0],
      list,
      waiting: list.filter((item) => !item.notifiedAt),
      left: stock(list[0].productId, list[0].color, list[0].size),
      last:
        list
          .map((item) => item.at)
          .sort()
          .at(-1) ?? "",
    }))
    .sort((a, b) => b.waiting.length - a.waiting.length);

  const notify = (key: string, count: number) => {
    const at = new Date().toISOString();
    office.update("restock", (list) =>
      list.map((item) =>
        `${item.productId}|${item.color}|${item.size}` === key && !item.notifiedAt
          ? { ...item, notifiedAt: at }
          : item,
      ),
    );
    toast(text.notified(count));
  };

  return (
    <>
      <Lead>{text.lead}</Lead>
      <Panel flush>
        <div className={tableWrap}>
          <table className={tableBase}>
            <thead>
              <tr>
                <th className={th}>{c.product}</th>
                <th className={th}>{c.option}</th>
                <th className={thRight}>{c.requests}</th>
                <th className={thRight}>{c.stock}</th>
                <th className={th}>{c.last}</th>
                <th className={th}>
                  <span className="sr-only">{text.notify}</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {groups.map((group) => {
                const product = productById[group.first.productId];
                const variant =
                  product?.variants.find((v) => v.color === group.first.color) ??
                  product?.variants[0];
                return (
                  <Fragment key={group.key}>
                    <tr>
                      <td className={td}>
                        <span className="flex items-center gap-3">
                          {variant && (
                            <Img className={`w-8 ${thumb}`} image={image(variant.images[0])} />
                          )}
                          <Link
                            className="font-en whitespace-nowrap underline-offset-4 hover:underline"
                            to={paths.admin("products", "edit", `id=${group.first.productId}`)}
                          >
                            {product?.name ?? group.first.productId}
                          </Link>
                        </span>
                      </td>
                      <td className={`${td} whitespace-nowrap`}>
                        {group.first.color}　{group.first.size}
                      </td>
                      <td className={tdRight}>
                        <button
                          type="button"
                          className={`${quiet} ml-auto`}
                          aria-expanded={open === group.key}
                          onClick={() => setOpen(open === group.key ? null : group.key)}
                        >
                          {text.people(group.waiting.length)}
                        </button>
                      </td>
                      <td className={tdRight}>
                        {group.left === 0 ? <Badge tone="sale">0</Badge> : group.left}
                      </td>
                      <td className={`${td} font-en whitespace-nowrap text-mute tabular-nums`}>
                        {dateStamp(group.last)}
                      </td>
                      <td className={`${td} text-right whitespace-nowrap`}>
                        {group.waiting.length === 0 ? (
                          <Badge tone="ok">{text.sent}</Badge>
                        ) : group.left > 0 ? (
                          <button
                            type="button"
                            className={`${primary} h-8 px-3`}
                            onClick={() => notify(group.key, group.waiting.length)}
                          >
                            {text.notify}
                          </button>
                        ) : (
                          <span className={mute}>{text.waitStock}</span>
                        )}
                      </td>
                    </tr>
                    {open === group.key && (
                      <tr>
                        <td className={`${td} bg-admin-head`} colSpan={6}>
                          <p className={`${mute} mb-2`}>{text.requesters}</p>
                          <ul className="flex flex-wrap gap-x-5 gap-y-1.5 text-12.5">
                            {group.list.map((item) => (
                              <li key={item.id}>
                                <Link
                                  className="underline-offset-4 hover:underline"
                                  to={paths.admin(
                                    "customers",
                                    "detail",
                                    `email=${encodeURIComponent(item.email)}`,
                                  )}
                                >
                                  {users[item.email]?.name ?? item.email}
                                </Link>
                                <span className={`${mute} ml-1.5 font-en`}>
                                  {dateStamp(item.at)}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </td>
                      </tr>
                    )}
                  </Fragment>
                );
              })}
            </tbody>
          </table>
          {groups.length === 0 && <p className={empty}>{text.empty}</p>}
        </div>
      </Panel>
    </>
  );
}
