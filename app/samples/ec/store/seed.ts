import { demoAccount, type Product, products } from "../content/catalog";
import { checkoutPage } from "../content/checkout";
import { couponSeeds } from "../content/office/marketing";
import { orderStatus } from "../content/orderStatus";
import { shippingDefaults } from "../content/shipping";
import { addDays, ymd } from "../lib/dates";
import { clients, guests } from "./clients";
import { extraMembers } from "./members";
import { couponDiscount, priceOf } from "./pricing";
import { codFeeFor, quoteFor, shipDay } from "./shipping";
import type { Address, Channel, Coupon, Order, Payment, User } from "./types";

const SEED = 20261206;
const SEED_DAYS = 60;
const DEMO_VISITS = 3;
const RECENT_DAYS = [0, 0, 1, 1];
const CANCEL_RATE = 0.04;
const CVS_RATE = 0.1;
const COD_RATE = 0.1;
const PHONE_RATE = 0.05;
const CVS_UNPAID_RATE = 0.15;
const CVS_DUE_DAYS = 3;
const GIFT_RATE = 0.22;
const PICK_RATE = 0.35;
const SLOT_ONLY_RATE = 0.25;
const SALE_USE_RATE = 0.8;
const SALE_EXTRA = 9;
const BIRTHDAY_RATE = 0.04;
const WELCOME_RATE = 0.5;
const CLIENT_NEWS_RATE = 0.85;
const PICK_SPREAD = 5;
const MINUTES = 60;
const HOUR_WEIGHTS = [3, 2, 1, 1, 0, 0, 1, 2, 3, 4, 5, 6, 8, 7, 5, 5, 6, 7, 8, 9, 11, 12, 10, 6];
const TRACKING_DIGITS = 12;
const ORDER_SERIAL_BASE = 1000;
const LINE_COUNTS = [1, 1, 1, 1, 1, 1, 2, 2, 2, 3];

const settings = shippingDefaults;
const none = checkoutPage.delivery.none;

const generator = (seed: number) => {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

export const seedCoupons = (now: Date): Coupon[] =>
  couponSeeds.map(({ from, to, ...coupon }) => ({
    ...coupon,
    starts: ymd(addDays(now, from)),
    ends: ymd(addDays(now, to)),
  }));

const demoAddresses: Address[] = [
  {
    name: demoAccount.name,
    kana: demoAccount.kana,
    zip: "150-0001",
    pref: "東京都",
    addr1: "渋谷区神宮前 3-12-8",
    addr2: "レジデンス神宮前 402",
    tel: "090-1234-5678",
    main: true,
  },
  {
    name: demoAccount.name,
    kana: demoAccount.kana,
    zip: "390-0811",
    pref: "長野県",
    addr1: "松本市中央 2-4-1",
    addr2: "",
    tel: "0263-12-3456",
    main: false,
  },
];

export const seedUsers = (now: Date): Record<string, User> => {
  const random = generator(SEED + 1);
  const users: Record<string, User> = {
    [demoAccount.email]: {
      pw: demoAccount.password,
      name: demoAccount.name,
      kana: demoAccount.kana,
      tel: demoAddresses[0].tel,
      since: "2025-04-12",
      news: true,
      addresses: demoAddresses,
    },
  };
  for (const client of clients) {
    const { email, since, visits: _visits, ...address } = client;
    users[email] = {
      pw: demoAccount.password,
      name: client.name,
      kana: client.kana,
      tel: client.tel,
      since,
      news: random() < CLIENT_NEWS_RATE,
      addresses: [{ ...address, main: true }],
    };
  }
  const taken = new Set([...Object.keys(users), ...guests.map((guest) => guest.email)]);
  for (const member of extraMembers(now, taken)) {
    users[member.email] = {
      pw: demoAccount.password,
      name: member.name,
      kana: member.kana,
      tel: "",
      since: member.since,
      news: member.news,
      addresses: [],
    };
  }
  return users;
};

type Buyer = {
  name: string;
  email: string;
  member: boolean;
  addresses: Omit<Address, "kana" | "main">[];
};

const buyers = (): Buyer[] => [
  ...clients.flatMap((client) =>
    Array.from({ length: client.visits }, () => ({
      name: client.name,
      email: client.email,
      member: true,
      addresses: [client],
    })),
  ),
  ...Array.from({ length: DEMO_VISITS }, () => ({
    name: demoAccount.name,
    email: demoAccount.email,
    member: true,
    addresses: demoAddresses,
  })),
  ...guests.map((guest) => ({
    name: guest.name,
    email: guest.email,
    member: false,
    addresses: [guest],
  })),
];

const tracking = (random: () => number) =>
  Array.from({ length: TRACKING_DIGITS }, () => Math.floor(random() * 10))
    .join("")
    .replace(/(\d{4})(\d{4})(\d{4})/, "$1-$2-$3");

const pickHour = (random: () => number) => {
  let left = random() * HOUR_WEIGHTS.reduce((sum, weight) => sum + weight, 0);
  const hour = HOUR_WEIGHTS.findIndex((weight) => {
    left -= weight;
    return left < 0;
  });
  return hour < 0 ? HOUR_WEIGHTS.length - 1 : hour;
};

const pickProduct = (random: () => number): Product => {
  const byPrice = [...products].sort((a, b) => priceOf(a) - priceOf(b));
  return byPrice[Math.floor(random() ** 2 * byPrice.length)];
};

const within = (coupon: Coupon, day: string) => coupon.starts <= day && day <= coupon.ends;

export const seedOrders = (now: Date): Order[] => {
  const random = generator(SEED);
  const pick = <T>(list: readonly T[]) => list[Math.floor(random() * list.length)];
  const today = new Date(now);
  today.setHours(0, 0, 0, 0);
  const coupons = seedCoupons(now);
  const [sale, , birthday, welcome] = coupons;
  const saleDays = couponSeeds[0].to - couponSeeds[0].from + 1;
  const all = buyers();
  const plan = all
    .map((buyer) => ({ buyer, sort: random() }))
    .sort((a, b) => a.sort - b.sort)
    .map(({ buyer }, i) => ({
      buyer,
      day: RECENT_DAYS[i] ?? 1 + Math.floor(random() * (SEED_DAYS - 1)),
    }));
  const members = all.filter((buyer) => buyer.member);
  for (let i = 0; i < SALE_EXTRA; i += 1) {
    plan.push({
      buyer: pick(members),
      day: -couponSeeds[0].from - Math.floor(random() * saleDays),
    });
  }

  const drafts = plan.map(({ buyer, day }) => {
    const at = addDays(today, -day);
    if (day === 0) {
      const elapsed = now.getHours() * MINUTES + now.getMinutes();
      at.setMinutes(Math.floor(random() * Math.max(1, elapsed)));
    } else {
      at.setHours(pickHour(random), Math.floor(random() * MINUTES));
    }
    return { buyer, day, at };
  });
  drafts.sort((a, b) => a.at.getTime() - b.at.getTime());

  const seen = new Set<string>();
  return drafts.map(({ buyer, day, at }, index) => {
    const { name, zip, pref, addr1, addr2, tel } = pick(buyer.addresses);
    const addr = { name, zip, pref, addr1, addr2, tel };
    const lines = Array.from({ length: pick(LINE_COUNTS) }, () => {
      const product = pickProduct(random);
      return {
        id: product.id,
        color: pick(product.variants).color,
        size: pick(product.sizes),
        qty: 1,
        price: priceOf(product),
      };
    });
    const first = !seen.has(buyer.email);
    seen.add(buyer.email);
    const placed = ymd(at);
    const sub = lines.reduce((sum, item) => sum + item.price * item.qty, 0);
    const preQuote = quoteFor(settings, sub, addr);
    const coupon =
      buyer.member && within(sale, placed) && random() < SALE_USE_RATE
        ? sale
        : buyer.member && random() < BIRTHDAY_RATE
          ? birthday
          : buyer.member && first && (preQuote?.fee ?? 0) > 0 && random() < WELCOME_RATE
            ? welcome
            : null;
    const discount = couponDiscount(lines, coupon);
    const quote = quoteFor(settings, sub - discount, addr);
    const ship = coupon?.kind === "shipping" ? 0 : (quote?.fee ?? 0);
    const giftWrap = random() < GIFT_RATE;
    const gift = giftWrap ? settings.giftFee : 0;
    const base = sub - discount + ship + gift;
    const channel: Channel = buyer.member && random() < PHONE_RATE ? "phone" : "web";
    const roll = random();
    const pay: Payment =
      channel === "phone" && base <= settings.payLimit
        ? "cod"
        : base > settings.payLimit
          ? "card"
          : roll < CVS_RATE
            ? "cvs"
            : roll < CVS_RATE + COD_RATE
              ? "cod"
              : "card";
    const cod = pay === "cod" ? (codFeeFor(settings, base) ?? 0) : 0;

    const days = quote?.days ?? 1;
    const canPick = quote !== null && quote.island === null;
    const paidLag = pay === "cvs" ? 1 : 0;
    let ships = addDays(shipDay(settings, at), paidLag);
    let date = none;
    let time = none;
    if (canPick && random() < PICK_RATE) {
      const wanted = addDays(ships, days + Math.floor(random() * PICK_SPREAD));
      date = ymd(wanted);
      time = pick([none, ...settings.slots]);
      ships = addDays(wanted, -days);
    } else if (canPick && random() < SLOT_ONLY_RATE) {
      time = pick(settings.slots);
    }
    const arrives = addDays(ships, days);

    const unpaid = pay === "cvs" && random() < CVS_UNPAID_RATE;
    const status =
      (unpaid && day > CVS_DUE_DAYS) || (day > 0 && random() < CANCEL_RATE)
        ? orderStatus.cancelled
        : unpaid || today < ships
          ? day === 0 || unpaid
            ? orderStatus.received
            : orderStatus.preparing
          : today <= arrives
            ? orderStatus.shipped
            : orderStatus.done;
    const sent = status === orderStatus.shipped || status === orderStatus.done;
    const paid = pay === "card" ? true : pay === "cvs" ? !unpaid : status === orderStatus.done;

    return {
      no: `AS-${placed.replace(/-/g, "")}-${String(ORDER_SERIAL_BASE + index + 1).slice(-4)}`,
      at: at.toISOString(),
      status,
      email: buyer.email,
      name: buyer.name,
      items: lines,
      sub,
      discount,
      coupon: coupon?.code ?? "",
      ship,
      cod,
      gift,
      giftWrap,
      total: base + cod,
      pay,
      paid,
      channel,
      addr,
      delivery: { date, time },
      tracking: sent ? tracking(random) : "",
      shippedAt: sent ? ymd(ships) : "",
    };
  });
};
