import { useEffect, useState } from "react";
import { Link } from "react-router";
import { image } from "../assets";
import { Img } from "../components/Img";
import { StatusPill } from "../components/StatusPill";
import { adminPage } from "../content/admin";
import { orderStatus, statusKey } from "../content/orderStatus";
import { paths } from "../content/paths";
import { categoryName } from "../store/filter";
import { useOffice } from "../store/office/OfficeContext";
import { productById, yen } from "../store/pricing";
import { useShop } from "../store/ShopContext";
import { ChevronIcon } from "./Icons";
import { awaitingPayment, readyToShip } from "./orders/shipment";
import { SalesChart } from "./SalesChart";
import { Sparkline } from "./Sparkline";
import {
  bestSellers,
  change,
  initialOf,
  newestFirst,
  period,
  stockCounts,
  timeStamp,
} from "./stats";
import {
  avatar,
  big,
  card,
  cardBody,
  cardHead,
  cardTitle,
  mute,
  num,
  quiet,
  row,
  rowLink,
  tableBase,
  tableWrap,
  td,
  tdRight,
  th,
  thRight,
  thumb,
} from "./ui";

const text = adminPage.dash;
const columns = adminPage.orders.columns;
const [, defaultDays] = text.periods;

type Props = { now: Date };

export function Dashboard() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => setNow(new Date()), []);
  return now ? <Overview now={now} /> : null;
}

function Delta({ value }: { value: number }) {
  return (
    <span className={`font-en text-11 tabular-nums ${value < 0 ? "text-sale" : "text-ok"}`}>
      {value > 0 ? "+" : ""}
      {value}%
    </span>
  );
}

function Overview({ now }: Props) {
  const office = useOffice();
  const { orders, stockOverrides } = useShop();
  const [days, setDays] = useState(defaultDays);
  const all = orders.all;
  const current = period(all, now, days);
  const previous = period(all, now, days, days);
  const stock = stockCounts(stockOverrides, adminPage.lowStock);

  const kpis = [
    {
      label: text.kpis.sales,
      value: yen(current.sales),
      delta: change(current.sales, previous.sales),
      series: current.daily.map((d) => d.sales),
    },
    {
      label: text.kpis.orders,
      value: text.orders(current.orders),
      delta: change(current.orders, previous.orders),
      series: current.daily.map((d) => d.orders),
    },
    {
      label: text.kpis.average,
      value: yen(current.average),
      delta: change(current.average, previous.average),
      series: current.daily.map((d) => d.average),
    },
    {
      label: text.kpis.units,
      value: text.units(current.units),
      delta: change(current.units, previous.units),
      series: current.daily.map((d) => d.units),
    },
  ];

  const byStatus = (status: string) => all.filter((order) => order.status === status).length;
  const tasks = [
    {
      label: text.tasks.received,
      count: byStatus(orderStatus.received),
      to: paths.admin("orders", "", `status=${statusKey(orderStatus.received)}`),
    },
    {
      label: text.tasks.preparing,
      count: all.filter(readyToShip).length,
      to: paths.admin("orders", "shipping"),
    },
    {
      label: text.tasks.awaitingPayment,
      count: all.filter(awaitingPayment).length,
      to: paths.admin("orders", "shipping", "tab=waiting"),
    },
    {
      label: text.tasks.returns,
      count: office.data?.returns.filter((item) => item.status === "requested").length ?? 0,
      to: paths.admin("orders", "returns"),
    },
    {
      label: text.tasks.inquiries,
      count: office.data?.inquiries.filter((item) => item.status === "open").length ?? 0,
      to: paths.admin("customers", "inquiries"),
    },
    {
      label: text.tasks.soldOut,
      count: stock.out,
      to: paths.admin("products", "stock", "stock=out"),
    },
    {
      label: text.tasks.lowStock,
      count: stock.low,
      to: paths.admin("products", "stock", "stock=low"),
    },
  ].filter((task) => task.count > 0);

  const best = bestSellers(current.all, text.bestCount);
  const bestTop = Math.max(1, ...best.map((item) => item.sales));

  return (
    <div className="grid grid-cols-one gap-5">
      <div className="flex flex-wrap items-center gap-3">
        <fieldset className="flex rounded-tab border border-line bg-w p-0.5">
          <legend className="sr-only">{text.periodLabel}</legend>
          {text.periods.map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={option === days}
              className="h-7.5 rounded-tab px-3.5 font-en text-11.5 text-mute transition-colors duration-200 hover:text-ink aria-pressed:bg-ink aria-pressed:text-w"
              onClick={() => setDays(option)}
            >
              {text.period(option)}
            </button>
          ))}
        </fieldset>
        <span className={mute}>{text.compare}</span>
      </div>

      <div className="grid grid-cols-four gap-4 max-md:grid-cols-two max-md:gap-3">
        {kpis.map((kpi) => (
          <section key={kpi.label} className={`${card} grid gap-1 px-5 pt-4 pb-3`}>
            <h2 className={mute}>{kpi.label}</h2>
            <div className="flex flex-wrap items-baseline justify-between gap-x-3">
              <b className={big}>{kpi.value}</b>
              <Delta value={kpi.delta} />
            </div>
            <Sparkline values={kpi.series} />
          </section>
        ))}
      </div>

      <div className="grid grid-cols-dash items-start gap-4 max-md:grid-cols-one">
        <section className={card}>
          <div className={cardHead}>
            <h2 className={cardTitle}>{text.chartTitle}</h2>
          </div>
          <div className={`${cardBody} pt-5`}>
            <SalesChart
              keys={current.keys}
              now={current.daily.map((d) => d.sales)}
              before={previous.daily.map((d) => d.sales)}
            />
          </div>
        </section>

        <section className={card}>
          <div className={cardHead}>
            <h2 className={cardTitle}>{text.tasksTitle}</h2>
          </div>
          {tasks.length === 0 ? (
            <p className={`${cardBody} ${mute}`}>{text.tasksDone}</p>
          ) : (
            <ul>
              {tasks.map((task) => (
                <li key={task.label} className="border-b border-line last:border-b-0">
                  <Link
                    className="group flex items-center gap-3 px-5 py-3.5 text-12.5 transition-colors duration-200 hover:bg-admin-row"
                    to={task.to}
                  >
                    <span className="flex-1">{task.label}</span>
                    <b className={`${num} text-14 font-normal`}>{task.count}</b>
                    <ChevronIcon className="size-3.5 text-mute transition-transform duration-200 group-hover:translate-x-0.5" />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      <div className="grid grid-cols-dash items-start gap-4 max-md:grid-cols-one">
        <section className={card}>
          <div className={cardHead}>
            <h2 className={cardTitle}>{text.recentTitle}</h2>
            <Link className={quiet} to={paths.admin("orders")}>
              {text.all}
              <ChevronIcon className="size-3" />
            </Link>
          </div>
          <div className={tableWrap}>
            <table className={tableBase}>
              <thead>
                <tr>
                  <th className={th}>{columns.no}</th>
                  <th className={th}>{columns.customer}</th>
                  <th className={thRight}>{columns.total}</th>
                  <th className={th}>{columns.status}</th>
                </tr>
              </thead>
              <tbody>
                {newestFirst(all)
                  .slice(0, text.recentCount)
                  .map((order) => (
                    <tr key={order.no} className={row}>
                      <td className={td}>
                        <Link
                          className={rowLink}
                          to={paths.admin("orders", "detail", `no=${order.no}`)}
                        >
                          {order.no}
                        </Link>
                        <span className={`block ${mute} font-en`}>{timeStamp(order.at)}</span>
                      </td>
                      <td className={td}>
                        <span className="flex items-center gap-2.5">
                          <i className={avatar}>{initialOf(order.name)}</i>
                          {order.name}
                        </span>
                      </td>
                      <td className={tdRight}>{yen(order.total)}</td>
                      <td className={td}>
                        <StatusPill status={order.status} />
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className={card}>
          <div className={cardHead}>
            <h2 className={cardTitle}>{text.bestTitle}</h2>
            <span className={mute}>{text.period(days)}</span>
          </div>
          <ol className="grid gap-4 px-5 py-4.5">
            {best.map((item, i) => {
              const product = productById[item.id];
              return (
                <li key={item.id} className="grid grid-cols-best items-center gap-3">
                  <span className={`${num} text-11 text-mute`}>{i + 1}</span>
                  {product ? (
                    <Img className={`w-9 ${thumb}`} image={image(product.variants[0].images[0])} />
                  ) : (
                    <span />
                  )}
                  <span className="grid min-w-0 gap-1.5">
                    <span className="truncate font-en text-12 tracking-2">
                      {product?.name ?? item.id}
                    </span>
                    <svg
                      className="h-0.5 w-full"
                      viewBox="0 0 100 1"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                    >
                      <rect width="100" height="1" className="fill-admin-bg" />
                      <rect width={(item.sales / bestTop) * 100} height="1" className="fill-ink" />
                    </svg>
                    <span className={`${mute} text-10.5`}>
                      {product ? categoryName(product.category) : ""}
                    </span>
                  </span>
                  <span className="grid justify-items-end gap-0.5">
                    <b className={`${num} text-12.5 font-normal`}>{yen(item.sales)}</b>
                    <span className={`${mute} font-en`}>{text.units(item.qty)}</span>
                  </span>
                </li>
              );
            })}
          </ol>
        </section>
      </div>
    </div>
  );
}
