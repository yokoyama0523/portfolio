import { useState } from "react";
import { Link } from "react-router";
import { image } from "../../assets";
import { Img } from "../../components/Img";
import { ordersPage, returnReasons } from "../../content/office/orders";
import { paths } from "../../content/paths";
import { useOffice } from "../../store/office/OfficeContext";
import type { ReturnRequest, ReturnStatus } from "../../store/office/types";
import { productById, yen } from "../../store/pricing";
import { useShop } from "../../store/ShopContext";
import { useToast } from "../../ui/ToastContext";
import { Badge, Lead, Panel, Tabs, type Tone } from "../kit";
import { dateStamp } from "../stats";
import {
  card,
  control,
  empty,
  eyebrow,
  mute,
  num,
  primary,
  quiet,
  row,
  rowLink,
  secondary,
  tableBase,
  tableWrap,
  td,
  tdRight,
  th,
  thRight,
  thumb,
} from "../ui";

const text = ordersPage.returns;
const c = text.columns;

export const returnTone: Record<ReturnStatus, Tone> = {
  requested: "warn",
  awaiting: "info",
  inspecting: "info",
  done: "ok",
  declined: "neutral",
};

const nextOf: Partial<Record<ReturnStatus, ReturnStatus>> = {
  requested: "awaiting",
  awaiting: "inspecting",
  inspecting: "done",
};

const reasonOf = (id: string) => returnReasons.find((item) => item.id === id)?.label ?? id;

function Detail({ entry }: { entry: ReturnRequest }) {
  const office = useOffice();
  const shop = useShop();
  const toast = useToast();
  const [note, setNote] = useState(entry.note);
  const next = nextOf[entry.status];
  const step =
    entry.status === "inspecting"
      ? text.steps.inspecting[entry.kind]
      : entry.status === "requested" || entry.status === "awaiting"
        ? text.steps[entry.status]
        : "";

  const save = (changes: Partial<ReturnRequest>) =>
    office.update("returns", (list) =>
      list.map((item) => (item.id === entry.id ? { ...item, ...changes } : item)),
    );

  const advance = () => {
    if (!next) return;
    if (next === "done") {
      for (const line of entry.lines) {
        shop.admin.setStock(
          line.id,
          line.color,
          line.size,
          shop.stock(line.id, line.color, line.size) + line.qty,
        );
        if (entry.kind === "exchange" && line.swap)
          shop.admin.setStock(
            line.id,
            line.color,
            line.swap,
            shop.stock(line.id, line.color, line.swap) - line.qty,
          );
      }
    }
    save({ status: next });
    office.log(entry.orderNo, "return", text.moved(entry.id, text.status[next]));
    toast(text.moved(entry.id, text.status[next]));
  };

  return (
    <Panel
      title={<span className="font-en">{entry.id}</span>}
      action={<Badge tone={returnTone[entry.status]}>{text.status[entry.status]}</Badge>}
    >
      <dl className="grid grid-cols-detail gap-x-3 gap-y-2 text-12.5">
        <dt className="text-mute">{c.order}</dt>
        <dd>
          <Link
            className="font-en underline-offset-4 hover:underline"
            to={paths.admin("orders", "detail", `no=${entry.orderNo}`)}
          >
            {entry.orderNo}
          </Link>
        </dd>
        <dt className="text-mute">{c.customer}</dt>
        <dd>{entry.name}</dd>
        <dt className="text-mute">{c.kind}</dt>
        <dd>{text.kinds[entry.kind]}</dd>
        <dt className="text-mute">{c.reason}</dt>
        <dd>{reasonOf(entry.reason)}</dd>
        {entry.tracking && (
          <>
            <dt className="text-mute">{text.returnTracking}</dt>
            <dd className="font-en">{entry.tracking}</dd>
          </>
        )}
      </dl>
      <h3 className={`${eyebrow} mt-5 mb-2.5`}>{text.lines}</h3>
      <ul className="grid gap-3">
        {entry.lines.map((line) => {
          const product = productById[line.id];
          const variant =
            product?.variants.find((v) => v.color === line.color) ?? product?.variants[0];
          return (
            <li
              key={`${line.id}|${line.color}|${line.size}`}
              className="grid grid-cols-line items-center gap-3 text-12.5"
            >
              {variant ? <Img className={thumb} image={image(variant.images[0])} /> : <span />}
              <span className="grid gap-0.5">
                <span className="font-en">{product?.name ?? line.id}</span>
                <span className={mute}>
                  {line.color}　{line.size}　×{line.qty}
                </span>
                {line.swap && <span className="text-12">{text.swap(line.swap)}</span>}
              </span>
              <span className={num}>{yen(line.price * line.qty)}</span>
            </li>
          );
        })}
      </ul>
      {entry.kind === "refund" && (
        <p className="mt-4 flex justify-between border-t border-line pt-3 text-13">
          <span>{text.refund}</span>
          <b className={`${num} font-medium`}>{yen(entry.refund)}</b>
        </p>
      )}
      <label className="mt-5 grid gap-1.5">
        <span className={mute}>{text.note}</span>
        <textarea
          className={`${control} h-auto min-h-18 py-2 leading-relaxed`}
          value={note}
          onChange={(event) => setNote(event.target.value)}
        />
      </label>
      <div className="mt-2 flex justify-end">
        <button
          type="button"
          className={`${secondary} h-8 px-3`}
          disabled={note === entry.note}
          onClick={() => {
            save({ note });
            toast(text.noteSaved);
          }}
        >
          {text.saveNote}
        </button>
      </div>
      {next && (
        <div className="mt-5 grid gap-2 border-t border-line pt-4">
          {entry.status === "inspecting" && <p className={mute}>{text.stocked}</p>}
          <button type="button" className={primary} onClick={advance}>
            {step}
          </button>
          <button
            type="button"
            className={`${quiet} justify-self-center text-sale hover:text-sale`}
            onClick={() => {
              if (!window.confirm(text.declineConfirm)) return;
              save({ status: "declined" });
              toast(text.moved(entry.id, text.status.declined));
            }}
          >
            {text.decline}
          </button>
        </div>
      )}
    </Panel>
  );
}

export function Returns() {
  const office = useOffice();
  const [tab, setTab] = useState("");
  const all = [...(office.data?.returns ?? [])].sort((a, b) => b.at.localeCompare(a.at));
  const rows = all.filter((item) => !tab || item.status === tab);
  const [openId, setOpenId] = useState<string | null>(null);
  const selected = rows.find((item) => item.id === openId) ?? rows[0] ?? null;
  return (
    <>
      <Lead>{text.lead}</Lead>
      <div className="grid grid-cols-page items-start gap-4 max-md:grid-cols-one">
        <section className={card}>
          <div className="px-5 pt-3">
            <Tabs
              items={text.tabs.map((item) => ({
                ...item,
                count: all.filter((entry) => !item.id || entry.status === item.id).length,
              }))}
              value={tab}
              label={text.lead}
              onChange={setTab}
            />
          </div>
          <div className={tableWrap}>
            <table className={tableBase}>
              <thead>
                <tr>
                  <th className={th}>{c.id}</th>
                  <th className={th}>{c.at}</th>
                  <th className={th}>{c.customer}</th>
                  <th className={th}>{c.kind}</th>
                  <th className={th}>{c.reason}</th>
                  <th className={thRight}>{c.amount}</th>
                  <th className={th}>{c.status}</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((entry) => (
                  <tr
                    key={entry.id}
                    className={`${row} ${selected?.id === entry.id ? "bg-admin-row" : ""}`}
                  >
                    <td className={td}>
                      <button
                        type="button"
                        className={rowLink}
                        aria-pressed={selected?.id === entry.id}
                        onClick={() => setOpenId(entry.id)}
                      >
                        {entry.id}
                      </button>
                    </td>
                    <td className={`${td} font-en whitespace-nowrap text-mute tabular-nums`}>
                      {dateStamp(entry.at)}
                    </td>
                    <td className={`${td} whitespace-nowrap`}>{entry.name}</td>
                    <td className={`${td} whitespace-nowrap`}>{text.kinds[entry.kind]}</td>
                    <td className={`${td} whitespace-nowrap text-mute`}>
                      {reasonOf(entry.reason)}
                    </td>
                    <td className={tdRight}>{entry.refund ? yen(entry.refund) : "—"}</td>
                    <td className={td}>
                      <Badge tone={returnTone[entry.status]}>{text.status[entry.status]}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {rows.length === 0 && <p className={empty}>{text.empty}</p>}
          </div>
        </section>
        {selected && <Detail key={`${selected.id}-${selected.status}`} entry={selected} />}
      </div>
    </>
  );
}
