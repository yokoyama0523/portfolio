import { useEffect, useState } from "react";
import { Link } from "react-router";
import { StatusPill } from "../components/StatusPill";
import { adminPage } from "../content/admin";
import { orderStatus } from "../content/orderStatus";
import { yen } from "../store/pricing";
import { useShop } from "../store/ShopContext";
import { productStock } from "../store/stock";
import { cell, head, note, softLink, table } from "../ui";
import { SalesChart } from "./SalesChart";
import { bestSellers, dailySales, kpis, lowStockCount, newestFirst } from "./stats";
import { cellRight, headRight, panel, panelTitle, split } from "./ui";

const text = adminPage.dash;
const c = text.columns;
const kpiText = "block text-11.5 text-mute";

type Props = { now: Date; onOpen: (no: string) => void };

export function Dashboard({ onOpen }: { onOpen: (no: string) => void }) {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => setNow(new Date()), []);
  return now ? <Overview now={now} onOpen={onOpen} /> : null;
}

function Overview({ now, onOpen }: Props) {
  const { orders, stockOverrides } = useShop();
  const all = orders.all;
  const k = kpis(all, stockOverrides, now, text.days);
  const days = dailySales(all, now, text.days);
  const cards = [
    {
      title: text.kpis.today,
      value: yen(k.today.total),
      note: text.kpis.todayNote(k.today.count, yen(k.yesterday)),
    },
    { title: text.kpis.month, value: yen(k.month.total), note: text.kpis.count(k.month.count) },
    {
      title: text.kpis.last30,
      value: yen(k.recent.total),
      note: (
        <>
          <i className={`text-11 not-italic ${k.change < 0 ? "text-sale" : "text-ok"}`}>
            {k.change >= 0 ? "+" : ""}
            {k.change}%
          </i>
          {text.kpis.compare}
        </>
      ),
    },
    { title: text.kpis.average, value: yen(k.average), note: text.kpis.averageNote },
    {
      title: text.kpis.soldOut,
      value: text.kpis.sku(k.soldOut),
      note: (
        <Link className={softLink} to={{ hash: "stock" }}>
          {text.kpis.seeStock}
        </Link>
      ),
    },
  ];
  const todo = [
    {
      label: text.todo.received,
      count: all.filter((o) => o.status === orderStatus.received).length,
      hash: "orders",
    },
    {
      label: text.todo.preparing,
      count: all.filter((o) => o.status === orderStatus.preparing).length,
      hash: "orders",
    },
    {
      label: text.todo.awaitingPayment,
      count: all.filter((o) => o.pay === "cvs" && o.status === orderStatus.received).length,
      hash: "orders",
    },
    {
      label: text.todo.lowStock,
      count: lowStockCount(stockOverrides, adminPage.lowStock),
      hash: "stock",
    },
  ];
  return (
    <>
      <div className="mb-5 grid grid-cols-five gap-3 max-md:grid-cols-two">
        {cards.map((card) => (
          <div key={card.title} className="border border-line bg-w px-4.5 py-4">
            <small className={kpiText}>{card.title}</small>
            <b className="mt-1 block font-en text-24 font-semibold tracking-n1">{card.value}</b>
            <small className={kpiText}>{card.note}</small>
          </div>
        ))}
      </div>
      <div className={split}>
        <div className={panel}>
          <h2 className={panelTitle}>
            {text.chartTitle}
            <span className={note}>
              {text.chartTotal(yen(days.reduce((sum, d) => sum + d.total, 0)))}
            </span>
          </h2>
          <SalesChart days={days} />
        </div>
        <div className={panel}>
          <h2 className={panelTitle}>{text.todoTitle}</h2>
          <table className={table}>
            <tbody>
              {todo.map((row) => (
                <tr key={row.label}>
                  <td className={cell}>{row.label}</td>
                  <td className={cellRight}>
                    <Link className="font-en text-16 font-semibold" to={{ hash: row.hash }}>
                      {row.count}
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className={split}>
        <div className={panel}>
          <h2 className={panelTitle}>
            {text.recentTitle}
            <Link className="border-b border-ink text-12" to={{ hash: "orders" }}>
              {text.all}
            </Link>
          </h2>
          <table className={table}>
            <thead>
              <tr>
                <th className={head}>{c.no}</th>
                <th className={head}>{c.at}</th>
                <th className={head}>{c.name}</th>
                <th className={headRight}>{c.total}</th>
                <th className={head}>{c.status}</th>
              </tr>
            </thead>
            <tbody>
              {newestFirst(all)
                .slice(0, text.recentCount)
                .map((order) => (
                  <tr key={order.no}>
                    <td className={cell}>
                      <button
                        type="button"
                        className="font-en font-medium"
                        onClick={() => onOpen(order.no)}
                      >
                        {order.no}
                      </button>
                    </td>
                    <td className={cell}>
                      {order.at.slice(5, 16).replace("T", " ").replace("-", "/")}
                    </td>
                    <td className={cell}>{order.name}</td>
                    <td className={cellRight}>{yen(order.total)}</td>
                    <td className={cell}>
                      <StatusPill status={order.status} />
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
        <div className={panel}>
          <h2 className={panelTitle}>{text.bestTitle}</h2>
          <table className={table}>
            <thead>
              <tr>
                <th className={head}>{c.product}</th>
                <th className={headRight}>{c.qty}</th>
                <th className={headRight}>{c.stock}</th>
              </tr>
            </thead>
            <tbody>
              {bestSellers(k.recentOrders, text.bestCount).map((row) => (
                <tr key={row.id}>
                  <td className={cell}>{row.product?.name ?? row.id}</td>
                  <td className={cellRight}>{row.qty}</td>
                  <td className={cellRight}>
                    {row.product ? productStock(stockOverrides, row.product) : "-"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
