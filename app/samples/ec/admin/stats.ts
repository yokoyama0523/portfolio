import { type Product, products } from "../content/catalog";
import { orderStatus } from "../content/orderStatus";
import { addDays, ymd } from "../lib/dates";
import { productById } from "../store/pricing";
import { type StockOverrides, stockOf } from "../store/stock";
import type { Order, User } from "../store/types";

const PERCENT = 100;

const pad = (value: number) => String(value).padStart(2, "0");
const dayOf = (iso: string) => ymd(new Date(iso));
const sumOf = (orders: Order[]) => orders.reduce((sum, order) => sum + order.total, 0);
const unitsOf = (orders: Order[]) =>
  orders.reduce((sum, order) => sum + order.items.reduce((n, item) => n + item.qty, 0), 0);

export const liveOrders = (orders: Order[]) =>
  orders.filter((order) => order.status !== orderStatus.cancelled);

export const skus = (list: Product[] = products) =>
  list.flatMap((product) =>
    product.variants.flatMap((variant) =>
      product.sizes.map((size) => ({ product, variant, size })),
    ),
  );

export const period = (orders: Order[], now: Date, days: number, back = 0) => {
  const live = liveOrders(orders);
  const keys = Array.from({ length: days }, (_, i) => ymd(addDays(now, i - days + 1 - back)));
  const byDay = keys.map((day) => live.filter((order) => dayOf(order.at) === day));
  const all = byDay.flat();
  const sales = sumOf(all);
  return {
    keys,
    all,
    daily: byDay.map((list) => ({
      sales: sumOf(list),
      orders: list.length,
      units: unitsOf(list),
      average: list.length ? sumOf(list) / list.length : 0,
    })),
    sales,
    orders: all.length,
    units: unitsOf(all),
    average: all.length ? sales / all.length : 0,
  };
};

export const change = (now: number, before: number) =>
  before ? Math.round(((now - before) / before) * PERCENT) : 0;

export const stockCounts = (overrides: StockOverrides, limit: number) => {
  const left = skus().map((sku) => stockOf(overrides, sku.product.id, sku.variant.color, sku.size));
  return {
    out: left.filter((n) => n === 0).length,
    low: left.filter((n) => n > 0 && n <= limit).length,
  };
};

export const bestSellers = (orders: Order[], count: number) => {
  const tally: Record<string, { qty: number; sales: number }> = {};
  for (const order of orders) {
    for (const item of order.items) {
      const row = tally[item.id] ?? { qty: 0, sales: 0 };
      tally[item.id] = { qty: row.qty + item.qty, sales: row.sales + item.price * item.qty };
    }
  }
  return Object.entries(tally)
    .sort((a, b) => b[1].sales - a[1].sales)
    .slice(0, count)
    .map(([id, row]) => ({ id, product: productById[id], ...row }));
};

export const newestFirst = (orders: Order[]) =>
  [...orders].sort((a, b) => b.at.localeCompare(a.at));

export const customerRows = (users: Record<string, User>, orders: Order[]) =>
  Object.entries(users)
    .map(([email, user]) => {
      const mine = liveOrders(orders).filter((order) => order.email === email);
      return {
        email,
        user,
        count: mine.length,
        total: sumOf(mine),
        last: mine.length
          ? (mine
              .map((order) => order.at)
              .sort()
              .at(-1) ?? "")
          : "",
      };
    })
    .sort((a, b) => b.total - a.total);

const csvCell = (value: string | number) => `"${String(value).replace(/"/g, '""')}"`;

export const ordersCsv = (head: string[], rows: (string | number)[][]) =>
  `﻿${[head, ...rows].map((row) => row.map(csvCell).join(",")).join("\n")}`;

export const dateStamp = (iso: string) => ymd(new Date(iso)).replace(/-/g, "/");

export const timeStamp = (iso: string) => {
  const date = new Date(iso);
  return `${dateStamp(iso)} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
};

export const compactYen = (value: number) =>
  value >= 10_000 ? `¥${Math.round(value / 10_000).toLocaleString("ja-JP")}万` : `¥${value}`;

export const initialOf = (name: string) => name.trim().charAt(0);

export const toNumber = (value: string) => Number(value.replace(/\D/g, "")) || 0;

export const ratio = (value: number, total: number) =>
  total ? `${((value / total) * 100).toFixed(1)}%` : "0%";

export const dayLabel = (day: string) => `${Number(day.slice(5, 7))}/${Number(day.slice(8, 10))}`;
