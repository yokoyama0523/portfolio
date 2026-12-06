import { useState } from "react";
import { ordersPage, returnReasons } from "../../content/office/orders";
import { useOffice } from "../../store/office/OfficeContext";
import type { ReturnKind, ReturnRequest } from "../../store/office/types";
import { productById } from "../../store/pricing";
import type { Order } from "../../store/types";
import { alert } from "../../ui";
import { useToast } from "../../ui/ToastContext";
import { Dialog, Field } from "../kit";
import { check, control, mute, primary, secondary, selectControl } from "../ui";

const text = ordersPage.returns;
const form = text.create;
const RETURN_BASE = 1000;
const NOT_RETURNABLE = ["pearl-earrings"];

type Props = { order: Order; open: boolean; onClose: () => void };

export function ReturnForm({ order, open, onClose }: Props) {
  const office = useOffice();
  const toast = useToast();
  const [kind, setKind] = useState<ReturnKind>("exchange");
  const [reason, setReason] = useState(returnReasons[0].id);
  const [picked, setPicked] = useState<number[]>([]);
  const [swaps, setSwaps] = useState<Record<number, string>>({});
  const [note, setNote] = useState("");
  const [missing, setMissing] = useState(false);

  const submit = () => {
    if (!picked.length) {
      setMissing(true);
      return;
    }
    const count = office.data?.returns.length ?? 0;
    const id = `RT-${RETURN_BASE + count + 1}`;
    const lines = picked.map((index) => {
      const item = order.items[index];
      return { ...item, swap: kind === "exchange" ? (swaps[index] ?? item.size) : "" };
    });
    const entry: ReturnRequest = {
      id,
      orderNo: order.no,
      email: order.email,
      name: order.name,
      kind,
      reason,
      lines,
      refund: kind === "refund" ? lines.reduce((sum, line) => sum + line.price * line.qty, 0) : 0,
      status: "requested",
      at: new Date().toISOString(),
      note: note.trim(),
      tracking: "",
    };
    office.update("returns", (list) => [...list, entry]);
    office.log(order.no, "returned", ordersPage.detail.events.returned(id));
    toast(form.done(id));
    onClose();
  };

  return (
    <Dialog open={open} title={form.title} onClose={onClose}>
      <form
        className="grid gap-5 px-6 py-6"
        onSubmit={(event) => {
          event.preventDefault();
          submit();
        }}
      >
        <h2 className="text-15 font-medium">{form.title}</h2>
        <fieldset className="grid gap-2">
          <legend className="mb-2 text-12 text-body-soft">{form.kind}</legend>
          <div className="flex gap-5">
            {(Object.keys(text.kinds) as ReturnKind[]).map((value) => (
              <label key={value} className="flex items-center gap-2 text-12.5">
                <input
                  type="radio"
                  name="kind"
                  className={check}
                  checked={kind === value}
                  onChange={() => setKind(value)}
                />
                {text.kinds[value]}
              </label>
            ))}
          </div>
        </fieldset>
        <Field label={form.reason}>
          <select
            className={selectControl}
            value={reason}
            onChange={(event) => setReason(event.target.value)}
          >
            {returnReasons.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label}
              </option>
            ))}
          </select>
        </Field>
        <fieldset className="grid gap-2.5">
          <legend className="mb-2 text-12 text-body-soft">{form.lines}</legend>
          {order.items.map((item, index) => {
            const product = productById[item.id];
            const blocked = NOT_RETURNABLE.includes(item.id);
            const on = picked.includes(index);
            return (
              <div
                key={`${item.id}|${item.color}|${item.size}`}
                className="flex flex-wrap items-center gap-3 rounded-tab border border-line px-3 py-2.5 text-12.5"
              >
                <label className="flex flex-1 items-center gap-2.5">
                  <input
                    type="checkbox"
                    className={check}
                    disabled={blocked}
                    checked={on}
                    onChange={() => {
                      setMissing(false);
                      setPicked((list) =>
                        on ? list.filter((value) => value !== index) : [...list, index],
                      );
                    }}
                  />
                  <span className="grid">
                    <span className="font-en">{product?.name ?? item.id}</span>
                    <span className={mute}>
                      {blocked ? form.notReturnable : `${item.color}　${item.size}　×${item.qty}`}
                    </span>
                  </span>
                </label>
                {kind === "exchange" && on && product && product.sizes.length > 1 && (
                  <select
                    className={`${selectControl} h-8`}
                    aria-label={form.swap}
                    value={swaps[index] ?? item.size}
                    onChange={(event) =>
                      setSwaps((current) => ({ ...current, [index]: event.target.value }))
                    }
                  >
                    {product.sizes.map((size) => (
                      <option key={size} value={size}>
                        {text.swap(size)}
                      </option>
                    ))}
                  </select>
                )}
              </div>
            );
          })}
          {missing && <p className={alert}>{form.needLine}</p>}
        </fieldset>
        <Field label={form.note}>
          <textarea
            className={`${control} h-auto min-h-18 py-2 leading-relaxed`}
            value={note}
            onChange={(event) => setNote(event.target.value)}
          />
        </Field>
        <div className="flex justify-end gap-2">
          <button type="button" className={secondary} onClick={onClose}>
            {form.cancel}
          </button>
          <button type="submit" className={primary}>
            {form.submit}
          </button>
        </div>
      </form>
    </Dialog>
  );
}
