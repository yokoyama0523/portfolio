import { ordersPage, returnReasons } from "../../content/office/orders";
import { useOffice } from "../../store/office/OfficeContext";
import type { ReturnKind, ReturnRequest, ReturnStatus } from "../../store/office/types";
import { useShop } from "../../store/ShopContext";
import type { Order } from "../../store/types";

const text = ordersPage.returns;
const RETURN_BASE = 1000;

export const reasonOf = (id: string) => returnReasons.find((item) => item.id === id)?.label ?? id;

export const NOT_RETURNABLE = ["pearl-earrings"];

export const nextReturnStatus: Partial<Record<ReturnStatus, ReturnStatus>> = {
  requested: "awaiting",
  awaiting: "inspecting",
  inspecting: "done",
};

export type ReturnDraft = {
  kind: ReturnKind;
  reason: string;
  picked: number[];
  swaps: Record<number, string>;
  note: string;
};

export function useReturns() {
  const office = useOffice();
  const shop = useShop();
  const all = [...(office.data?.returns ?? [])].sort((a, b) => b.at.localeCompare(a.at));

  const save = (id: string, changes: Partial<ReturnRequest>) =>
    office.update("returns", (list) =>
      list.map((item) => (item.id === id ? { ...item, ...changes } : item)),
    );

  const restock = (entry: ReturnRequest) => {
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
  };

  const advance = (entry: ReturnRequest) => {
    const next = nextReturnStatus[entry.status];
    if (!next) return "";
    if (next === "done") restock(entry);
    save(entry.id, { status: next });
    const message = text.moved(entry.id, text.status[next]);
    office.log(entry.orderNo, "return", message);
    return message;
  };

  const decline = (entry: ReturnRequest) => {
    save(entry.id, { status: "declined" });
    return text.moved(entry.id, text.status.declined);
  };

  const create = (order: Order, draft: ReturnDraft) => {
    const id = `RT-${RETURN_BASE + all.length + 1}`;
    const lines = draft.picked.map((index) => {
      const item = order.items[index];
      return { ...item, swap: draft.kind === "exchange" ? (draft.swaps[index] ?? item.size) : "" };
    });
    const entry: ReturnRequest = {
      id,
      orderNo: order.no,
      email: order.email,
      name: order.name,
      kind: draft.kind,
      reason: draft.reason,
      lines,
      refund:
        draft.kind === "refund" ? lines.reduce((sum, line) => sum + line.price * line.qty, 0) : 0,
      status: "requested",
      at: new Date().toISOString(),
      note: draft.note.trim(),
      tracking: "",
    };
    office.update("returns", (list) => [...list, entry]);
    office.log(order.no, "returned", ordersPage.detail.events.returned(id));
    return id;
  };

  return { all, save, advance, decline, create };
}
