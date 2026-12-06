import { categories, products } from "../../content/catalog";
import { pageSeeds, postSeeds } from "../../content/office/cms";
import { inquirySeeds, noteSeeds, rankSeeds } from "../../content/office/customers";
import { newsletterSeeds } from "../../content/office/marketing";
import { abandonedSeeds, returnSeeds } from "../../content/office/orders";
import {
  costRates,
  productCodes,
  productStatusSeeds,
  productTags,
  restockSeeds,
} from "../../content/office/products";
import {
  legalSeed,
  mailSeeds,
  policySeeds,
  profileSeed,
  roleSeeds,
  staffSeeds,
} from "../../content/office/settings";
import { orderStatus } from "../../content/orderStatus";
import { addDays, ymd } from "../../lib/dates";
import { guests } from "../clients";
import { seedCoupons } from "../seed";
import { baseStock } from "../stock";
import type { Order, User } from "../types";
import { membersOf, reachOf } from "./segments";
import type { Office, ProductMeta } from "./types";

const SEED = 61206;
const HOUR = 3600000;
const SEND_HOUR = 10;
const RETURN_BASE = 1000;
const INQUIRY_BASE = 2400;
const CART_BASE = 500;
const TAX_RATE = 1.1;
const COST_STEP = 100;
const RECOVER_WINDOW = 72;
const REPLY_GAP = [0, 3, 7, 20];
const RESTOCK_DAYS = 30;
const SEO_LENGTH = 80;
const TRACKING_DIGITS = 12;

const generator = (seed: number) => {
  let state = seed;
  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };
};

const hoursAgo = (now: Date, hours: number) => new Date(now.getTime() - hours * HOUR);

const codeOf = (category: string, index: number) =>
  `${productCodes[category] ?? "XX"}26-${String(index + 1).padStart(3, "0")}`;

const metaSeed = (now: Date, random: () => number): Record<string, ProductMeta> =>
  Object.fromEntries(
    products.map((product, index) => [
      product.id,
      {
        name: product.name,
        price: product.price,
        category: product.category,
        description: product.description,
        material: product.material,
        madeIn: product.madeIn,
        care: product.care,
        status: productStatusSeeds[product.id] ?? "active",
        code: codeOf(product.category, index),
        cost:
          Math.round(
            ((product.price / TAX_RATE) * (costRates[product.category] ?? 0.3)) / COST_STEP,
          ) * COST_STEP,
        tags: productTags[product.id] ?? [],
        seoTitle: `${product.name}｜ASAGI`,
        seoDescription: product.description.slice(0, SEO_LENGTH),
        updated: ymd(addDays(now, -Math.floor(random() * 90))),
      },
    ]),
  );

const nextSize = (sizes: string[], size: string) => {
  const at = sizes.indexOf(size);
  return sizes[at + 1] ?? sizes[at - 1] ?? size;
};

const trackingOf = (random: () => number) =>
  Array.from({ length: TRACKING_DIGITS }, () => Math.floor(random() * 10))
    .join("")
    .replace(/(\d{4})(\d{4})(\d{4})/, "$1-$2-$3");

export const seedOffice = (now: Date, orders: Order[], users: Record<string, User>): Office => {
  const random = generator(SEED);
  const pick = <T>(list: readonly T[]) => list[Math.floor(random() * list.length)];
  const members = membersOf(users, orders);
  const buyers = members.filter((member) => member.orders.length > 0);
  const browsers = members.filter((member) => member.orders.length === 0);
  const productById = Object.fromEntries(products.map((product) => [product.id, product]));

  const shipped = orders.filter(
    (order) =>
      (order.status === orderStatus.done || order.status === orderStatus.shipped) &&
      order.shippedAt &&
      order.items.some((item) => item.id !== "pearl-earrings"),
  );
  const used = new Set<string>();
  const returns = returnSeeds
    .map((seed) => {
      const at = hoursAgo(now, seed.days * 24 + 2 + Math.floor(random() * 6));
      const wanted = addDays(at, -seed.after).getTime();
      const fits = (line: Order["items"][number]) =>
        line.id !== "pearl-earrings" &&
        (seed.kind === "refund" || (productById[line.id]?.sizes.length ?? 0) > 1);
      const order = shipped
        .filter(
          (item) =>
            !used.has(item.no) &&
            new Date(item.shippedAt).getTime() <= at.getTime() &&
            item.items.some(fits),
        )
        .sort(
          (a, b) =>
            Math.abs(new Date(a.shippedAt).getTime() - wanted) -
            Math.abs(new Date(b.shippedAt).getTime() - wanted),
        )[0];
      if (!order) return null;
      used.add(order.no);
      const item = order.items.find(fits) ?? order.items[0];
      const product = productById[item.id];
      return {
        orderNo: order.no,
        email: order.email,
        name: order.name,
        kind: seed.kind,
        reason: seed.reason,
        lines: [
          {
            ...item,
            qty: 1,
            swap: seed.kind === "exchange" ? nextSize(product?.sizes ?? [], item.size) : "",
          },
        ],
        refund: seed.kind === "refund" ? item.price : 0,
        status: seed.status,
        at: at.toISOString(),
        note: seed.note,
        tracking: seed.status === "requested" ? "" : trackingOf(random),
      };
    })
    .filter((entry) => entry !== null)
    .sort((a, b) => a.at.localeCompare(b.at))
    .map((entry, i) => ({ id: `RT-${RETURN_BASE + i + 1}`, ...entry }));

  const abandoned = abandonedSeeds.map((seed, i) => {
    const at = hoursAgo(now, seed.hours);
    const recovered = seed.recovered
      ? orders.find((order) => {
          const placed = new Date(order.at).getTime();
          return placed > at.getTime() && placed - at.getTime() < RECOVER_WINDOW * HOUR;
        })
      : undefined;
    const person = recovered
      ? { email: recovered.email, name: recovered.name }
      : seed.member
        ? (({ email, user }) => ({ email, name: user.name }))(
            pick(browsers.length ? browsers : buyers),
          )
        : (({ email, name }) => ({ email, name }))(pick(guests));
    const lines = recovered
      ? recovered.items
      : Array.from({ length: random() < 0.7 ? 1 : 2 }, () => {
          const product = pick(products);
          return {
            id: product.id,
            color: pick(product.variants).color,
            size: pick(product.sizes),
            qty: 1,
            price: product.price,
          };
        });
    return {
      id: `C-${CART_BASE + abandonedSeeds.length - i}`,
      at: at.toISOString(),
      email: person.email,
      name: person.name,
      lines,
      step: seed.step,
      device: seed.device,
      remindedAt: seed.reminded ? new Date(at.getTime() + 4 * HOUR).toISOString() : "",
      recoveredNo: recovered?.no ?? "",
    };
  });

  const inquiries = inquirySeeds.map((seed, i) => {
    const asker = pick(buyers);
    const order = seed.order
      ? asker.orders.map((o) => o).sort((a, b) => b.at.localeCompare(a.at))[0]
      : null;
    const start = hoursAgo(now, seed.hours);
    return {
      id: `Q-${INQUIRY_BASE + inquirySeeds.length - i}`,
      at: start.toISOString(),
      email: asker.email,
      name: asker.user.name,
      topic: seed.topic,
      orderNo: order?.no ?? "",
      subject: seed.subject,
      status: seed.status,
      assignee: seed.assignee,
      messages: seed.messages.map((message, index) => {
        const at = new Date(start.getTime() + (REPLY_GAP[index] ?? index * 6) * HOUR);
        return {
          from: message.from,
          body: message.body,
          by: message.from === "staff" ? seed.assignee : asker.user.name,
          at: (at > now ? now : at).toISOString(),
        };
      }),
    };
  });

  const newsletters = newsletterSeeds.map((seed, i) => {
    const at = addDays(now, seed.days);
    at.setHours(SEND_HOUR, 0, 0, 0);
    const recipients = reachOf(members, seed.segment, at);
    return {
      id: `N-${newsletterSeeds.length - i}`,
      subject: seed.subject,
      segment: seed.segment,
      status: seed.status,
      at: at.toISOString(),
      recipients: seed.status === "sent" ? recipients : 0,
      opens: Math.round(recipients * seed.open),
      clicks: Math.round(recipients * seed.click),
      sales: seed.sales,
      body: seed.body,
    };
  });

  const skuList = products
    .flatMap((product) =>
      product.variants.flatMap((variant) =>
        product.sizes.map((size) => ({
          product,
          color: variant.color,
          size,
          left: baseStock(product.id, variant.color, size),
        })),
      ),
    )
    .sort((a, b) => b.product.price - a.product.price);
  const targets = [
    ...skuList
      .filter((sku) => sku.left === 0)
      .slice(0, restockSeeds.soldOut.length)
      .map((sku, i) => ({ ...sku, count: restockSeeds.soldOut[i] })),
    ...skuList
      .filter((sku) => sku.left === 1)
      .slice(0, restockSeeds.back.length)
      .map((sku, i) => ({ ...sku, count: restockSeeds.back[i] })),
  ];
  const restock = targets.flatMap((sku, i) =>
    Array.from({ length: sku.count }, (_, n) => ({
      id: `R-${i}-${n}`,
      productId: sku.product.id,
      color: sku.color,
      size: sku.size,
      email: pick(members).email,
      at: addDays(now, -Math.floor(random() * RESTOCK_DAYS)).toISOString(),
      notifiedAt: "",
    })),
  );

  return {
    returns,
    abandoned,
    inquiries,
    coupons: seedCoupons(now),
    newsletters,
    posts: postSeeds.map((seed, i) => ({
      id: `P-${postSeeds.length - i}`,
      title: seed.title,
      category: seed.category,
      at: ymd(addDays(now, seed.days)),
      status: seed.status,
      body: seed.body,
    })),
    pages: pageSeeds.map((seed, i) => ({
      id: `G-${pageSeeds.length - i}`,
      title: seed.title,
      slug: seed.slug,
      status: seed.status,
      updated: ymd(addDays(now, seed.days)),
      description: seed.description,
      body: seed.body,
    })),
    staff: staffSeeds.map((seed, i) => ({
      id: `S-${i + 1}`,
      name: seed.name,
      email: seed.email,
      role: seed.role,
      lastSeen: hoursAgo(now, seed.hours).toISOString(),
      twoFactor: seed.twoFactor,
      active: seed.active,
    })),
    roles: roleSeeds.map((role) => ({ ...role, scopes: [...role.scopes] })),
    profile: { ...profileSeed },
    legal: { ...legalSeed },
    tax: {
      rate: 10,
      reduced: 8,
      display: "included",
      rounding: "floor",
      invoice: "T0123456789012",
    },
    mails: mailSeeds.map(({ id, subject, body }) => ({ id, subject, body, enabled: true })),
    policies: policySeeds.map((seed) => ({
      id: seed.id,
      body: seed.body,
      updated: ymd(addDays(now, seed.days)),
    })),
    ranks: rankSeeds.map((rank) => ({ ...rank })),
    categories: categories.map((category) => ({ ...category, visible: true })),
    restock,
    logs: [],
    notes: Object.fromEntries(
      Object.entries(noteSeeds).map(([email, note]) => [email, { ...note, tags: [...note.tags] }]),
    ),
    products: metaSeed(now, random),
  };
};
