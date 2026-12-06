import { useState } from "react";
import { checkoutPage } from "../../../content/checkout";
import { ordersPage } from "../../../content/office/orders";
import { addDays, ymd } from "../../../lib/dates";
import { useOffice } from "../../../store/office/OfficeContext";
import { cartTotals, priceOf, productById } from "../../../store/pricing";
import { useShop } from "../../../store/ShopContext";
import { earliestArrival, quoteFor } from "../../../store/shipping";
import type { Address, CartLine, Payment, User } from "../../../store/types";

const text = ordersPage.create;
const none = checkoutPage.delivery.none;
const FIND_LIMIT = 6;

export type AddressDraft = Omit<Address, "main">;

const blank: AddressDraft = {
  name: "",
  kana: "",
  zip: "",
  pref: "",
  addr1: "",
  addr2: "",
  tel: "",
};

const addressOf = (user: User | undefined): AddressDraft => {
  if (!user) return blank;
  const main = user.addresses.find((item) => item.main) ?? user.addresses[0];
  return main
    ? { ...blank, ...main }
    : { ...blank, name: user.name, kana: user.kana, tel: user.tel };
};

const sameLine = (a: CartLine, b: Omit<CartLine, "qty">) =>
  a.id === b.id && a.color === b.color && a.size === b.size;

export function useOrderDraft(now: Date, preset: string) {
  const shop = useShop();
  const office = useOffice();
  const [email, setEmail] = useState(preset);
  const [guest, setGuest] = useState(false);
  const [address, setAddress] = useState(() => addressOf(shop.users[preset]));
  const [lines, setLines] = useState<CartLine[]>([]);
  const [date, setDate] = useState(none);
  const [time, setTime] = useState(none);
  const [gift, setGift] = useState(false);
  const methods = text.methods.filter((method) =>
    shop.settings.methods.includes(method.value as Payment),
  );
  const [pay, setPay] = useState((methods[0]?.value ?? "cod") as Payment);
  const [memo, setMemo] = useState("");
  const [missing, setMissing] = useState(false);

  const member = guest ? undefined : shop.users[email];
  const dest = address.pref ? { pref: address.pref, zip: address.zip } : null;
  const totals = cartTotals(lines, shop.settings, { pay: lines.length ? pay : "", gift, dest });
  const quote = dest ? quoteFor(shop.settings, totals.sub, dest) : null;
  const first = quote && !quote.island ? earliestArrival(shop.settings, now, quote) : null;
  const dates = first
    ? Array.from({ length: shop.settings.pickDays }, (_, i) => ymd(addDays(first, i)))
    : [];

  const findMembers = (query: string) => {
    const keyword = query.trim().toLowerCase();
    if (!keyword) return [];
    return Object.entries(shop.users)
      .filter(([key, user]) => `${key}${user.name}${user.kana}`.toLowerCase().includes(keyword))
      .slice(0, FIND_LIMIT);
  };

  const chooseMember = (key: string) => {
    setEmail(key);
    setGuest(false);
    setAddress(addressOf(shop.users[key]));
  };

  const startGuest = () => {
    setGuest(true);
    setEmail("");
    setAddress(blank);
  };

  const clearCustomer = () => {
    setGuest(false);
    setEmail("");
  };

  const setAddressField = (key: keyof AddressDraft, value: string) =>
    setAddress((current) => ({ ...current, [key]: value }));

  const leftOf = (line: Omit<CartLine, "qty">) =>
    shop.stock(line.id, line.color, line.size) -
    lines.filter((item) => sameLine(item, line)).reduce((sum, item) => sum + item.qty, 0);

  const addLine = (line: CartLine) => {
    if (line.qty < 1 || leftOf(line) < line.qty) return;
    setLines((list) =>
      list.some((item) => sameLine(item, line))
        ? list.map((item) => (sameLine(item, line) ? { ...item, qty: item.qty + line.qty } : item))
        : [...list, line],
    );
  };

  const removeLine = (index: number) => setLines((list) => list.filter((_, i) => i !== index));

  const complete =
    email.trim() &&
    address.name.trim() &&
    address.zip.trim() &&
    address.pref &&
    address.addr1.trim() &&
    address.tel.trim() &&
    lines.length > 0;

  const submit = () => {
    if (!complete || totals.overLimit) {
      setMissing(true);
      return null;
    }
    const { kana: _kana, ...shipTo } = address;
    const order = shop.orders.place({
      email: email.trim(),
      name: address.name.trim(),
      items: lines.map((line) => ({ ...line, price: priceOf(productById[line.id]) })),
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
    return order.no;
  };

  return {
    customer: {
      email,
      setEmail,
      guest,
      member,
      findMembers,
      chooseMember,
      startGuest,
      clearCustomer,
    },
    address: { value: address, set: setAddressField },
    lines: { list: lines, leftOf, add: addLine, remove: removeLine },
    delivery: { dates, date, setDate, time, setTime, slots: shop.settings.slots, gift, setGift },
    payment: { methods, pay, setPay, memo, setMemo },
    totals,
    payLimit: shop.settings.payLimit,
    missing: missing && !complete,
    submit,
  };
}

export type OrderDraft = ReturnType<typeof useOrderDraft>;
