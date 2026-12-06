import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router";
import { products } from "../../content/catalog";
import { checkoutPage } from "../../content/checkout";
import { ordersPage } from "../../content/office/orders";
import { paths } from "../../content/paths";
import { prefectures } from "../../content/prefectures";
import { addDays, fromYmd, jpDate, ymd } from "../../lib/dates";
import { useOffice } from "../../store/office/OfficeContext";
import { cartTotals, productById, yen } from "../../store/pricing";
import { useShop } from "../../store/ShopContext";
import { earliestArrival, quoteFor } from "../../store/shipping";
import type { Address, CartLine, Payment } from "../../store/types";
import { alert } from "../../ui";
import { useToast } from "../../ui/ToastContext";
import { Field, Panel, Toggle, useNow } from "../kit";
import { initialOf } from "../stats";
import {
  avatar,
  control,
  mute,
  num,
  primary,
  quiet,
  secondary,
  selectControl,
  smallControl,
} from "../ui";

const text = ordersPage.create;
const none = checkoutPage.delivery.none;
const FIND_LIMIT = 6;
const line = "flex justify-between gap-4 py-1 text-12.5";

type Draft = Omit<Address, "main">;

const blank: Draft = { name: "", kana: "", zip: "", pref: "", addr1: "", addr2: "", tel: "" };

export function OrderCreate() {
  const shop = useShop();
  const office = useOffice();
  const toast = useToast();
  const navigate = useNavigate();
  const now = useNow();
  const [params] = useSearchParams();
  const preset = params.get("email") ?? "";
  const [email, setEmail] = useState(preset);
  const [find, setFind] = useState("");
  const [guest, setGuest] = useState(false);
  const [addr, setAddr] = useState<Draft>(() => {
    const user = shop.users[preset];
    const main = user?.addresses.find((item) => item.main) ?? user?.addresses[0];
    return main
      ? { ...blank, ...main }
      : user
        ? { ...blank, name: user.name, kana: user.kana, tel: user.tel }
        : blank;
  });
  const [lines, setLines] = useState<CartLine[]>([]);
  const [productId, setProductId] = useState(products[0].id);
  const [color, setColor] = useState(products[0].variants[0].color);
  const [size, setSize] = useState(products[0].sizes[0]);
  const [qty, setQty] = useState(1);
  const [date, setDate] = useState(none);
  const [time, setTime] = useState(none);
  const [gift, setGift] = useState(false);
  const methods = text.methods.filter((method) =>
    shop.settings.methods.includes(method.value as Payment),
  );
  const [pay, setPay] = useState<Payment>((methods[0]?.value ?? "cod") as Payment);
  const [memo, setMemo] = useState("");
  const [missing, setMissing] = useState(false);

  const user = shop.users[email];
  const keyword = find.trim().toLowerCase();
  const found = keyword
    ? Object.entries(shop.users)
        .filter(([key, item]) => `${key}${item.name}${item.kana}`.toLowerCase().includes(keyword))
        .slice(0, FIND_LIMIT)
    : [];

  const product = productById[productId];
  const left =
    shop.stock(productId, color, size) -
    lines
      .filter((l) => l.id === productId && l.color === color && l.size === size)
      .reduce((s, l) => s + l.qty, 0);
  const dest = addr.pref ? { pref: addr.pref, zip: addr.zip } : null;
  const totals = cartTotals(lines, shop.settings, { pay: lines.length ? pay : "", gift, dest });
  const quote = dest ? quoteFor(shop.settings, totals.sub, dest) : null;
  const first = now && quote && !quote.island ? earliestArrival(shop.settings, now, quote) : null;
  const dates = first
    ? Array.from({ length: shop.settings.pickDays }, (_, i) => ymd(addDays(first, i)))
    : [];

  const choose = (key: string) => {
    const picked = shop.users[key];
    const main = picked.addresses.find((item) => item.main) ?? picked.addresses[0];
    setEmail(key);
    setGuest(false);
    setFind("");
    setAddr(
      main
        ? { ...blank, ...main }
        : { ...blank, name: picked.name, kana: picked.kana, tel: picked.tel },
    );
  };

  const add = () => {
    if (left < qty || qty < 1) return;
    setLines((list) => {
      const same = list.find((l) => l.id === productId && l.color === color && l.size === size);
      return same
        ? list.map((l) => (l === same ? { ...l, qty: l.qty + qty } : l))
        : [...list, { id: productId, color, size, qty }];
    });
    setQty(1);
  };

  const submit = () => {
    const ready =
      email.trim() &&
      addr.name.trim() &&
      addr.zip.trim() &&
      addr.pref &&
      addr.addr1.trim() &&
      addr.tel.trim() &&
      lines.length;
    if (!ready || totals.overLimit) {
      setMissing(true);
      return;
    }
    const { kana: _kana, ...shipTo } = addr;
    const order = shop.orders.place({
      email: email.trim(),
      name: addr.name.trim(),
      items: lines.map((l) => ({ ...l, price: productById[l.id].price })),
      sub: totals.sub,
      discount: 0,
      coupon: "",
      ship: totals.ship,
      cod: totals.cod,
      gift: totals.gift,
      giftWrap: gift,
      total: totals.total,
      pay,
      addr: shipTo,
      delivery: { date: dates.includes(date) ? date : none, time: dates.length ? time : none },
      tracking: "",
      channel: "phone",
    });
    if (memo.trim()) office.log(order.no, "memo", memo.trim());
    toast(text.done(order.no));
    navigate(paths.admin("orders", "detail", `no=${order.no}`));
  };

  const field = (key: keyof Draft, label: string, className = "") => (
    <Field label={label} className={className}>
      <input
        className={control}
        value={addr[key] ?? ""}
        onChange={(event) => setAddr((current) => ({ ...current, [key]: event.target.value }))}
      />
    </Field>
  );

  return (
    <>
      <p className="mb-5 max-w-lead text-12.5 leading-relaxed text-mute">{text.lead}</p>
      <div className="grid grid-cols-page items-start gap-4 max-md:grid-cols-one">
        <div className="grid grid-cols-one gap-4">
          <Panel title={text.customer}>
            {user && !guest ? (
              <div className="flex items-center justify-between gap-3">
                <p className="flex items-center gap-3">
                  <i className={avatar}>{initialOf(user.name)}</i>
                  <span className="grid">
                    <span className="text-13">{user.name}</span>
                    <span className={`${mute} font-en`}>{email}</span>
                  </span>
                </p>
                <button type="button" className={quiet} onClick={() => setEmail("")}>
                  {text.change}
                </button>
              </div>
            ) : guest ? (
              <div className="grid grid-cols-two gap-3 max-md:grid-cols-one">
                <Field label={text.email} className="col-span-full">
                  <input
                    className={`${control} font-en`}
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                  />
                </Field>
                <button
                  type="button"
                  className={`${quiet} col-span-full justify-self-start`}
                  onClick={() => {
                    setGuest(false);
                    setEmail("");
                  }}
                >
                  {text.change}
                </button>
              </div>
            ) : (
              <div className="grid gap-2">
                <input
                  className={control}
                  type="search"
                  placeholder={text.find}
                  aria-label={text.find}
                  value={find}
                  onChange={(event) => setFind(event.target.value)}
                />
                {keyword && (
                  <ul className="grid rounded-tab border border-line">
                    {found.map(([key, item]) => (
                      <li key={key} className="border-b border-line last:border-b-0">
                        <button
                          type="button"
                          className="flex w-full items-center gap-3 px-3 py-2 text-left text-12.5 hover:bg-admin-row"
                          onClick={() => choose(key)}
                        >
                          <i className={avatar}>{initialOf(item.name)}</i>
                          <span className="grid">
                            <span>{item.name}</span>
                            <span className={`${mute} font-en`}>{key}</span>
                          </span>
                        </button>
                      </li>
                    ))}
                    {found.length === 0 && (
                      <li className={`${mute} px-3 py-3`}>{text.findEmpty}</li>
                    )}
                  </ul>
                )}
                <button
                  type="button"
                  className={`${quiet} justify-self-start`}
                  onClick={() => {
                    setGuest(true);
                    setEmail("");
                    setAddr(blank);
                  }}
                >
                  {text.newCustomer}
                </button>
              </div>
            )}
          </Panel>

          <Panel title={text.address}>
            <div className="grid grid-cols-two gap-3 max-md:grid-cols-one">
              {field("name", text.name)}
              {field("kana", text.kana)}
              {field("zip", text.zip)}
              <Field label={text.pref}>
                <select
                  className={selectControl}
                  value={addr.pref}
                  onChange={(event) =>
                    setAddr((current) => ({ ...current, pref: event.target.value }))
                  }
                >
                  <option value="" />
                  {prefectures.map((pref) => (
                    <option key={pref}>{pref}</option>
                  ))}
                </select>
              </Field>
              {field("addr1", text.addr1, "col-span-full")}
              {field("addr2", text.addr2, "col-span-full")}
              {field("tel", text.tel)}
            </div>
          </Panel>

          <Panel title={text.items}>
            <div className="flex flex-wrap items-end gap-2">
              <Field label={text.product} className="min-w-0 flex-1 basis-60">
                <select
                  className={selectControl}
                  value={productId}
                  onChange={(event) => {
                    const next = productById[event.target.value];
                    setProductId(next.id);
                    setColor(next.variants[0].color);
                    setSize(next.sizes[0]);
                  }}
                >
                  {products.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name}　{yen(item.price)}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label={text.color}>
                <select
                  className={selectControl}
                  value={color}
                  onChange={(event) => setColor(event.target.value)}
                >
                  {product.variants.map((variant) => (
                    <option key={variant.color}>{variant.color}</option>
                  ))}
                </select>
              </Field>
              <Field label={text.size}>
                <select
                  className={selectControl}
                  value={size}
                  onChange={(event) => setSize(event.target.value)}
                >
                  {product.sizes.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </Field>
              <Field label={text.qty}>
                <input
                  className={`${smallControl} h-9`}
                  type="number"
                  min={1}
                  max={Math.max(1, left)}
                  value={qty}
                  onChange={(event) => setQty(Math.max(1, Number(event.target.value) || 1))}
                />
              </Field>
              <button type="button" className={secondary} disabled={left < qty} onClick={add}>
                {text.add}
              </button>
            </div>
            <p className={`${mute} mt-2`}>{left > 0 ? text.left(left) : text.soldOut}</p>
            <ul className="mt-4 grid border-t border-line">
              {lines.map((item, index) => (
                <li
                  key={`${item.id}|${item.color}|${item.size}`}
                  className="flex items-center gap-3 border-b border-line py-2.5 text-12.5"
                >
                  <span className="grid flex-1">
                    <span className="font-en">{productById[item.id].name}</span>
                    <span className={mute}>
                      {item.color}　{item.size}　×{item.qty}
                    </span>
                  </span>
                  <span className={num}>{yen(productById[item.id].price * item.qty)}</span>
                  <button
                    type="button"
                    className={quiet}
                    onClick={() => setLines((list) => list.filter((_, i) => i !== index))}
                  >
                    {text.remove}
                  </button>
                </li>
              ))}
              {lines.length === 0 && <li className={`${mute} py-4`}>{text.noItems}</li>}
            </ul>
          </Panel>

          <Panel title={text.delivery}>
            <div className="grid grid-cols-two gap-3 max-md:grid-cols-one">
              <Field label={text.date}>
                <select
                  className={selectControl}
                  value={date}
                  disabled={!dates.length}
                  onChange={(event) => setDate(event.target.value)}
                >
                  <option value={none}>{text.fastest}</option>
                  {dates.map((day) => (
                    <option key={day} value={day}>
                      {jpDate(fromYmd(day))}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label={text.time}>
                <select
                  className={selectControl}
                  value={time}
                  disabled={!dates.length}
                  onChange={(event) => setTime(event.target.value)}
                >
                  <option value={none}>{none}</option>
                  {shop.settings.slots.map((slot) => (
                    <option key={slot}>{slot}</option>
                  ))}
                </select>
              </Field>
            </div>
            <div className="mt-4">
              <Toggle checked={gift} onChange={setGift} label={text.gift} />
            </div>
          </Panel>

          <Panel title={text.payment}>
            <div className="grid gap-2">
              {methods.map((method) => (
                <label key={method.value} className="flex items-center gap-2.5 text-12.5">
                  <input
                    type="radio"
                    name="pay"
                    className="size-3.5 accent-ink"
                    checked={pay === method.value}
                    onChange={() => setPay(method.value as Payment)}
                  />
                  {method.label}
                </label>
              ))}
            </div>
            <Field label={text.memo} className="mt-4">
              <textarea
                className={`${control} h-auto min-h-18 py-2 leading-relaxed`}
                value={memo}
                onChange={(event) => setMemo(event.target.value)}
              />
            </Field>
          </Panel>
        </div>

        <Panel title={text.summary} className="sticky top-24 max-md:static">
          <p className={line}>
            <span className="text-mute">{ordersPage.detail.sub}</span>
            <span className={num}>{yen(totals.sub)}</span>
          </p>
          <p className={line}>
            <span className="text-mute">{ordersPage.detail.ship}</span>
            <span className={num}>
              {totals.quote ? (totals.ship ? yen(totals.ship) : ordersPage.detail.free) : "—"}
            </span>
          </p>
          {totals.cod > 0 && (
            <p className={line}>
              <span className="text-mute">{ordersPage.detail.cod}</span>
              <span className={num}>{yen(totals.cod)}</span>
            </p>
          )}
          {totals.gift > 0 && (
            <p className={line}>
              <span className="text-mute">{ordersPage.detail.wrap}</span>
              <span className={num}>{yen(totals.gift)}</span>
            </p>
          )}
          <p className={`${line} mt-2 border-t border-line pt-3 text-14`}>
            <span>{ordersPage.detail.total}</span>
            <b className={`${num} font-medium`}>{yen(totals.total)}</b>
          </p>
          {totals.overLimit && (
            <p className={`${alert} mt-2`}>{text.overLimit(yen(shop.settings.payLimit))}</p>
          )}
          {missing && !totals.overLimit && <p className={`${alert} mt-2`}>{text.missing}</p>}
          <button type="button" className={`${primary} mt-4 w-full`} onClick={submit}>
            {text.submit}
          </button>
        </Panel>
      </div>
    </>
  );
}
