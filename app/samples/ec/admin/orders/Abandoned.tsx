import { useState } from "react";
import { Link } from "react-router";
import { image } from "../../assets";
import { Img } from "../../components/Img";
import { ordersPage } from "../../content/office/orders";
import { paths } from "../../content/paths";
import { useOffice } from "../../store/office/OfficeContext";
import type { AbandonedCart } from "../../store/office/types";
import { productById, yen } from "../../store/pricing";
import { useShop } from "../../store/ShopContext";
import { useToast } from "../../ui/ToastContext";
import { Badge, Kpi, KpiRow, Lead, Tabs, type Tone, useNow } from "../kit";
import { compactYen, initialOf, timeStamp } from "../stats";
import {
  above,
  avatar,
  card,
  check,
  empty,
  mute,
  primary,
  row,
  tableBase,
  tableWrap,
  td,
  tdRight,
  th,
  thRight,
  thumb,
} from "../ui";

const text = ordersPage.abandoned;
const c = text.columns;
const HOUR = 3600000;
const WINDOW_DAYS = 30;

type State = "open" | "reminded" | "recovered";

const stateOf = (cart: AbandonedCart): State =>
  cart.recoveredNo ? "recovered" : cart.remindedAt ? "reminded" : "open";

const tones: Record<State, Tone> = { open: "warn", reminded: "info", recovered: "ok" };

const totalOf = (cart: AbandonedCart) =>
  cart.lines.reduce((sum, line) => sum + line.price * line.qty, 0);

export function Abandoned() {
  const office = useOffice();
  const { users } = useShop();
  const toast = useToast();
  const now = useNow();
  const [tab, setTab] = useState("");
  const [picked, setPicked] = useState<string[]>([]);
  const carts = office.data?.abandoned ?? [];
  const since = now ? now.getTime() - WINDOW_DAYS * 24 * HOUR : 0;
  const recent = carts.filter((cart) => new Date(cart.at).getTime() >= since);
  const recovered = recent.filter((cart) => cart.recoveredNo);
  const reminded = recent.filter((cart) => cart.remindedAt);
  const rows = carts.filter((cart) => !tab || stateOf(cart) === tab);
  const remindable = (cart: AbandonedCart) => stateOf(cart) === "open";
  const pickable = rows.filter(remindable);
  const allPicked = pickable.length > 0 && pickable.every((cart) => picked.includes(cart.id));

  const remind = () => {
    const at = new Date().toISOString();
    office.update("abandoned", (list) =>
      list.map((cart) => (picked.includes(cart.id) ? { ...cart, remindedAt: at } : cart)),
    );
    toast(text.reminded(picked.length));
    setPicked([]);
  };

  return (
    <>
      <Lead>{text.lead}</Lead>
      <KpiRow>
        <Kpi label={text.stats.count} value={recent.length} />
        <Kpi
          label={text.stats.value}
          value={compactYen(recent.reduce((s, cart) => s + totalOf(cart), 0))}
        />
        <Kpi label={text.stats.recovered} value={recovered.length} />
        <Kpi
          label={text.stats.rate}
          value={`${reminded.length ? Math.round((recovered.length / reminded.length) * 100) : 0}%`}
        />
      </KpiRow>
      <section className={card}>
        <div className="flex flex-wrap items-end justify-between gap-3 px-5 pt-3">
          <Tabs
            className="flex-1"
            items={text.tabs.map((item) => ({
              ...item,
              count: carts.filter((cart) => !item.id || stateOf(cart) === item.id).length,
            }))}
            value={tab}
            label={text.lead}
            onChange={(id) => {
              setTab(id);
              setPicked([]);
            }}
          />
          <button
            type="button"
            className={`${primary} mb-2`}
            disabled={!picked.length}
            onClick={remind}
          >
            {picked.length ? text.remindSelected(picked.length) : text.remind}
          </button>
        </div>
        <div className={tableWrap}>
          <table className={tableBase}>
            <thead>
              <tr>
                <th className={`${th} w-10 pr-0`}>
                  <input
                    className={check}
                    type="checkbox"
                    aria-label={text.selectAll}
                    checked={allPicked}
                    disabled={!pickable.length}
                    onChange={() => setPicked(allPicked ? [] : pickable.map((cart) => cart.id))}
                  />
                </th>
                <th className={th}>{c.at}</th>
                <th className={th}>{c.customer}</th>
                <th className={th}>{c.items}</th>
                <th className={thRight}>{c.total}</th>
                <th className={th}>{c.step}</th>
                <th className={th}>{c.device}</th>
                <th className={th}>{c.status}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((cart) => {
                const state = stateOf(cart);
                const hours = now
                  ? Math.max(1, Math.round((now.getTime() - new Date(cart.at).getTime()) / HOUR))
                  : 0;
                const member = users[cart.email];
                return (
                  <tr key={cart.id} className={row}>
                    <td className={`${td} pr-0`}>
                      <input
                        className={`${check} ${above}`}
                        type="checkbox"
                        aria-label={text.select(cart.id)}
                        disabled={!remindable(cart)}
                        checked={picked.includes(cart.id)}
                        onChange={() =>
                          setPicked((list) =>
                            list.includes(cart.id)
                              ? list.filter((id) => id !== cart.id)
                              : [...list, cart.id],
                          )
                        }
                      />
                    </td>
                    <td className={`${td} whitespace-nowrap`}>
                      <span className="block">{text.ago(hours)}</span>
                      <span className={`${mute} font-en tabular-nums`}>{timeStamp(cart.at)}</span>
                    </td>
                    <td className={td}>
                      <span className="flex items-center gap-2.5 whitespace-nowrap">
                        <i className={avatar}>{initialOf(cart.name)}</i>
                        <span className="grid">
                          {member ? (
                            <Link
                              className={`${above} underline-offset-4 hover:underline`}
                              to={paths.admin(
                                "customers",
                                "detail",
                                `email=${encodeURIComponent(cart.email)}`,
                              )}
                            >
                              {cart.name}
                            </Link>
                          ) : (
                            <span>{cart.name}</span>
                          )}
                          <span className={`${mute} font-en`}>
                            {member ? cart.email : text.guest}
                          </span>
                        </span>
                      </span>
                    </td>
                    <td className={td}>
                      <span className="flex items-center gap-1.5">
                        {cart.lines.map((line) => {
                          const product = productById[line.id];
                          const variant =
                            product?.variants.find((v) => v.color === line.color) ??
                            product?.variants[0];
                          return variant ? (
                            <Img
                              key={`${line.id}|${line.color}|${line.size}`}
                              className={`w-6.5 ${thumb}`}
                              image={image(variant.images[0])}
                              alt={product?.name}
                            />
                          ) : null;
                        })}
                      </span>
                    </td>
                    <td className={tdRight}>{yen(totalOf(cart))}</td>
                    <td className={`${td} whitespace-nowrap`}>{text.steps[cart.step]}</td>
                    <td className={`${td} whitespace-nowrap text-mute`}>
                      {text.devices[cart.device]}
                    </td>
                    <td className={`${td} whitespace-nowrap`}>
                      <Badge tone={tones[state]}>{text.status[state]}</Badge>
                      {state === "reminded" && (
                        <span className={`${mute} mt-1 block font-en`}>
                          {text.remindedAt(timeStamp(cart.remindedAt))}
                        </span>
                      )}
                      {state === "recovered" && (
                        <Link
                          className={`${above} ${mute} mt-1 block font-en underline-offset-4 hover:underline`}
                          to={paths.admin("orders", "detail", `no=${cart.recoveredNo}`)}
                        >
                          {text.recoveredBy(cart.recoveredNo)}
                        </Link>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {rows.length === 0 && <p className={empty}>{text.empty}</p>}
        </div>
      </section>
    </>
  );
}
