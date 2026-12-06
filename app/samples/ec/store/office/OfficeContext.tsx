import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { ensureShopSeeded } from "../boot";
import { read, write } from "../storage";
import type { Order, User } from "../types";
import { seedOffice } from "./seed";
import type { Office, OrderLog } from "./types";

const officeKeys = [
  "returns",
  "abandoned",
  "inquiries",
  "coupons",
  "newsletters",
  "posts",
  "pages",
  "staff",
  "roles",
  "profile",
  "legal",
  "tax",
  "mails",
  "policies",
  "ranks",
  "categories",
  "restock",
  "logs",
  "notes",
  "products",
] as const satisfies readonly (keyof Office)[];

const keyOf = (key: keyof Office) => `office_${key}`;

const load = (): Office => {
  ensureShopSeeded();
  if (!read("office_seeded", 0)) {
    const seeded = seedOffice(
      new Date(),
      read<Order[]>("orders", []),
      read<Record<string, User>>("users", {}),
    );
    for (const key of officeKeys) write(keyOf(key), seeded[key]);
    write("office_seeded", 1);
    return seeded;
  }
  return Object.fromEntries(
    officeKeys.map((key) => [key, read<unknown>(keyOf(key), null)]),
  ) as Office;
};

function useOfficeState() {
  const [office, setOffice] = useState<Office | null>(null);
  useEffect(() => setOffice(load()), []);

  const update = useCallback(
    <K extends keyof Office>(key: K, change: (current: Office[K]) => Office[K]) => {
      setOffice((current) => {
        if (!current) return current;
        const next = change(current[key]);
        write(keyOf(key), next);
        return { ...current, [key]: next };
      });
    },
    [],
  );

  const log = useCallback(
    (no: string, kind: string, text: string) =>
      update("logs", (logs) => [
        {
          id: `L-${Date.now()}-${logs.length}`,
          no,
          at: new Date().toISOString(),
          kind,
          text,
        } satisfies OrderLog,
        ...logs,
      ]),
    [update],
  );

  const reload = useCallback(() => setOffice(load()), []);

  return useMemo(() => ({ data: office, update, log, reload }), [office, update, log, reload]);
}

export type OfficeStore = ReturnType<typeof useOfficeState>;

const OfficeContext = createContext<OfficeStore | null>(null);

export function OfficeProvider({ children }: { children: ReactNode }) {
  return <OfficeContext value={useOfficeState()}>{children}</OfficeContext>;
}

export function useOffice() {
  const value = useContext(OfficeContext);
  if (!value) throw new Error("useOffice must be used inside OfficeProvider");
  return value;
}
