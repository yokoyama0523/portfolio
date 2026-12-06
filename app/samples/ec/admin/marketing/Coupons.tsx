import { useState } from "react";
import { Link } from "react-router";
import { categories } from "../../content/catalog";
import { marketingPage } from "../../content/office/marketing";
import { orderStatus } from "../../content/orderStatus";
import { paths } from "../../content/paths";
import { addDays, ymd } from "../../lib/dates";
import { couponUses } from "../../store/coupons";
import { useOffice } from "../../store/office/OfficeContext";
import { yen } from "../../store/pricing";
import { useShop } from "../../store/ShopContext";
import { quoteFor } from "../../store/shipping";
import type { Coupon, CouponKind } from "../../store/types";
import { useToast } from "../../ui/ToastContext";
import { PlusIcon } from "../Icons";
import { Badge, Dialog, Field, Lead, Tabs, Toggle, type Tone, useNow } from "../kit";
import {
  card,
  control,
  empty,
  mute,
  primary,
  row,
  rowLink,
  secondary,
  selectControl,
  tableBase,
  tableWrap,
  td,
  tdRight,
  th,
  thRight,
} from "../ui";

const text = marketingPage.coupons;
const editor = text.editor;
const c = text.columns;
const NEW_DAYS = 30;
const slash = (day: string) => day.replace(/-/g, "/");

type State = "live" | "soon" | "ended" | "off";

const tones: Record<State, Tone> = { live: "ok", soon: "info", ended: "neutral", off: "warn" };

const categoryJa = (id: string) => categories.find((item) => item.id === id)?.ja ?? id;

export const effectOf = (coupon: Coupon) =>
  coupon.kind === "percent"
    ? text.effect.percent(coupon.value)
    : coupon.kind === "yen"
      ? text.effect.yen(yen(coupon.value))
      : text.effect.shipping;

const rulesOf = (coupon: Coupon) => {
  const list = [
    coupon.minimum ? text.rules.minimum(yen(coupon.minimum)) : "",
    coupon.target ? text.rules.target(categoryJa(coupon.target)) : "",
    coupon.members ? text.rules.members : "",
    coupon.once ? text.rules.once : "",
    coupon.limit ? text.rules.limit(coupon.limit) : "",
  ].filter(Boolean);
  return list.length ? list.join("、") : text.rules.none;
};

function CouponEditor({
  coupon,
  open,
  onClose,
}: {
  coupon: Coupon | null;
  open: boolean;
  onClose: () => void;
}) {
  const office = useOffice();
  const { orders } = useShop();
  const toast = useToast();
  const [draft, setDraft] = useState<Coupon>(
    () =>
      coupon ?? {
        code: "",
        name: "",
        kind: "percent",
        value: 10,
        minimum: 0,
        target: "",
        starts: ymd(new Date()),
        ends: ymd(addDays(new Date(), NEW_DAYS)),
        limit: 0,
        once: true,
        members: false,
        active: true,
      },
  );
  const [problem, setProblem] = useState("");
  const set = <K extends keyof Coupon>(key: K, value: Coupon[K]) =>
    setDraft((current) => ({ ...current, [key]: value }));
  const used = coupon ? orders.all.filter((order) => order.coupon === coupon.code) : [];

  const save = () => {
    const code = draft.code.trim().toUpperCase();
    if (!code) return setProblem(editor.needCode);
    const list = office.data?.coupons ?? [];
    if (list.some((item) => item.code === code && item.code !== coupon?.code))
      return setProblem(editor.taken);
    const next = { ...draft, code, name: draft.name.trim() || effectOf(draft) };
    office.update("coupons", (current) =>
      coupon
        ? current.map((item) => (item.code === coupon.code ? next : item))
        : [next, ...current],
    );
    toast(editor.saved);
    onClose();
  };

  return (
    <Dialog open={open} title={coupon ? editor.editTitle : editor.newTitle} onClose={onClose} wide>
      <form
        className="grid gap-5 px-6 py-6"
        onSubmit={(event) => {
          event.preventDefault();
          save();
        }}
      >
        <h2 className="text-15 font-medium">{coupon ? editor.editTitle : editor.newTitle}</h2>
        <div className="grid grid-cols-two gap-4 max-md:grid-cols-one">
          <Field label={editor.code} hint={editor.codeHint} error={problem || undefined}>
            <input
              className={`${control} font-en tracking-4 uppercase`}
              value={draft.code}
              aria-invalid={problem ? true : undefined}
              onChange={(event) => {
                setProblem("");
                set("code", event.target.value.replace(/[^0-9a-z]/gi, ""));
              }}
            />
          </Field>
          <Field label={editor.name}>
            <input
              className={control}
              value={draft.name}
              onChange={(event) => set("name", event.target.value)}
            />
          </Field>
          <Field label={editor.kind}>
            <select
              className={selectControl}
              value={draft.kind}
              onChange={(event) => set("kind", event.target.value as CouponKind)}
            >
              {text.kinds.map((kind) => (
                <option key={kind.id} value={kind.id}>
                  {kind.label}
                </option>
              ))}
            </select>
          </Field>
          {draft.kind !== "shipping" && (
            <Field label={editor.value}>
              <input
                className={`${control} font-en tabular-nums`}
                type="number"
                min={0}
                max={draft.kind === "percent" ? 100 : undefined}
                value={draft.value}
                onChange={(event) => set("value", Number(event.target.value) || 0)}
              />
            </Field>
          )}
          <Field label={editor.minimum}>
            <input
              className={`${control} font-en tabular-nums`}
              type="number"
              min={0}
              step={10000}
              value={draft.minimum}
              onChange={(event) => set("minimum", Number(event.target.value) || 0)}
            />
          </Field>
          <Field label={editor.target}>
            <select
              className={selectControl}
              value={draft.target}
              onChange={(event) => set("target", event.target.value)}
            >
              <option value="">{editor.allCategories}</option>
              {categories.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.ja}
                </option>
              ))}
            </select>
          </Field>
          <Field label={editor.starts}>
            <input
              className={`${control} font-en`}
              type="date"
              value={draft.starts}
              onChange={(event) => set("starts", event.target.value)}
            />
          </Field>
          <Field label={editor.ends}>
            <input
              className={`${control} font-en`}
              type="date"
              min={draft.starts}
              value={draft.ends}
              onChange={(event) => set("ends", event.target.value)}
            />
          </Field>
          <Field label={editor.limit} hint={editor.limitHint}>
            <input
              className={`${control} font-en tabular-nums`}
              type="number"
              min={0}
              value={draft.limit}
              onChange={(event) => set("limit", Number(event.target.value) || 0)}
            />
          </Field>
        </div>
        <div className="grid gap-3 border-t border-line pt-4">
          <Toggle
            checked={draft.once}
            onChange={(value) => set("once", value)}
            label={editor.once}
          />
          <Toggle
            checked={draft.members}
            onChange={(value) => set("members", value)}
            label={editor.members}
          />
          <Toggle
            checked={draft.active}
            onChange={(value) => set("active", value)}
            label={editor.active}
          />
        </div>
        {coupon && (
          <div className="border-t border-line pt-4">
            <p className="mb-2 text-12 text-body-soft">{editor.orders}</p>
            {used.length ? (
              <ul className="flex flex-wrap gap-x-4 gap-y-1.5 text-12.5">
                {used.map((order) => (
                  <li key={order.no}>
                    <Link
                      className="font-en underline-offset-4 hover:underline"
                      to={paths.admin("orders", "detail", `no=${order.no}`)}
                    >
                      {order.no}
                    </Link>
                    <span className={`${mute} ml-1.5`}>{order.name}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className={mute}>{editor.noOrders}</p>
            )}
          </div>
        )}
        <div className="flex justify-end gap-2">
          <button type="button" className={secondary} onClick={onClose}>
            {marketingPage.cancel}
          </button>
          <button type="submit" className={primary}>
            {editor.save}
          </button>
        </div>
      </form>
    </Dialog>
  );
}

export function Coupons() {
  const office = useOffice();
  const { orders, settings } = useShop();
  const now = useNow();
  const today = now ? ymd(now) : "";
  const [tab, setTab] = useState("");
  const [editing, setEditing] = useState<{ coupon: Coupon | null } | null>(null);
  const coupons = office.data?.coupons ?? [];
  const usesOf = (coupon: Coupon) => couponUses(orders.all, coupon.code);
  const stateOf = (coupon: Coupon): State =>
    !coupon.active
      ? "off"
      : today < coupon.starts
        ? "soon"
        : today > coupon.ends || (coupon.limit > 0 && usesOf(coupon) >= coupon.limit)
          ? "ended"
          : "live";
  const discountOf = (coupon: Coupon) =>
    orders.all
      .filter((order) => order.coupon === coupon.code && order.status !== orderStatus.cancelled)
      .reduce(
        (sum, order) =>
          sum +
          (coupon.kind === "shipping"
            ? (quoteFor(settings, order.sub - order.discount, order.addr)?.fee ?? 0)
            : order.discount),
        0,
      );
  const rows = coupons.filter((coupon) => !tab || stateOf(coupon) === tab);

  return (
    <>
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <Lead>{text.lead}</Lead>
        <button type="button" className={primary} onClick={() => setEditing({ coupon: null })}>
          <PlusIcon className="size-3.5" />
          {text.create}
        </button>
      </div>
      <section className={card}>
        <div className="px-5 pt-3">
          <Tabs
            items={text.tabs.map((item) => ({
              ...item,
              count: coupons.filter((coupon) => !item.id || stateOf(coupon) === item.id).length,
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
                <th className={th}>{c.code}</th>
                <th className={th}>{c.name}</th>
                <th className={th}>{c.rule}</th>
                <th className={th}>{c.period}</th>
                <th className={thRight}>{c.used}</th>
                <th className={thRight}>{c.discount}</th>
                <th className={th}>{c.status}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((coupon) => {
                const state = stateOf(coupon);
                return (
                  <tr key={coupon.code} className={row}>
                    <td className={td}>
                      <button
                        type="button"
                        className={`${rowLink} tracking-4`}
                        onClick={() => setEditing({ coupon })}
                      >
                        {coupon.code}
                      </button>
                    </td>
                    <td className={td}>
                      <span className="block min-w-36">{coupon.name}</span>
                      <span className={mute}>{effectOf(coupon)}</span>
                    </td>
                    <td className={`${td} min-w-40 text-mute`}>{rulesOf(coupon)}</td>
                    <td className={`${td} font-en whitespace-nowrap text-mute tabular-nums`}>
                      {text.period(slash(coupon.starts), slash(coupon.ends))}
                    </td>
                    <td className={`${tdRight} font-f`}>
                      {text.used(usesOf(coupon), coupon.limit)}
                    </td>
                    <td className={tdRight}>{yen(discountOf(coupon))}</td>
                    <td className={td}>
                      <Badge tone={tones[state]}>{text.status[state]}</Badge>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {rows.length === 0 && <p className={empty}>{text.empty}</p>}
        </div>
      </section>
      {editing && (
        <CouponEditor
          key={editing.coupon?.code ?? "new"}
          coupon={editing.coupon}
          open
          onClose={() => setEditing(null)}
        />
      )}
    </>
  );
}
