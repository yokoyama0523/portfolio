import { useSyncExternalStore } from "react";
import {
  quoteId,
  type SeedQuote,
  type SeedVisit,
  seedClients,
  seedQuotes,
  seedVisits,
  visitId,
} from "../content/seeds";
import type { StaffId } from "../content/staff";
import { addBusinessDays, addDays, atTime, startOfToday, ymd } from "../lib/dates";

export type QuoteStatus = SeedQuote["status"];
export type VisitStatus = SeedVisit["status"];
export type Kind = "quotes" | "visits";

export type Client = {
  company: string;
  dept: string;
  name: string;
  tel: string;
  email: string;
  industry: string;
};

export type Drawing = { name: string; size: number };
export type Part = { name: string; material: string; quantity: string; finish: string };
export type Reply = { amount: number; days: number; message: string; sentAt: string };

export type Event =
  | { at: string; kind: "received" }
  | { at: string; kind: "owner"; owner: StaffId | "" }
  | { at: string; kind: "quote"; status: QuoteStatus }
  | { at: string; kind: "visit"; status: VisitStatus }
  | { at: string; kind: "reply"; amount: number };

type Request = {
  id: string;
  receivedAt: string;
  client: Client;
  note: string;
  owner: StaffId | "";
  memo: string;
  history: Event[];
};

export type Quote = Request & {
  status: QuoteStatus;
  drawings: Drawing[];
  parts: Part[];
  due: string;
  reply: Reply | null;
};

export type Visit = Request & {
  status: VisitStatus;
  date: string;
  time: string;
  interests: string[];
  people: string;
};

export type Settings = {
  replyDays: number;
  visitWeekdays: number[];
  visitTime: string;
  visitLookahead: number;
};

type State = {
  quotes: Quote[];
  visits: Visit[];
  settings: Settings;
  signedIn: boolean;
};

export type OfficeData = State;

const PREFIX = "minato_v1_";

export const defaultSettings: Settings = {
  replyDays: 3,
  visitWeekdays: [1, 2, 3, 4, 5],
  visitTime: "14:00",
  visitLookahead: 28,
};

const later = (from: Date, hours: number) => new Date(from.getTime() + hours * 60 * 60 * 1000);

const replyMessage =
  "図面を拝見しました。単価・納期は表のとおりです。検査成績書（三次元測定）を含みます。数量が変わる場合は、あらためてお見積もりします。";

const seedQuote = (seed: SeedQuote): Quote => {
  const today = startOfToday();
  const received = atTime(addDays(today, -seed.ago), seed.at);
  const owner = seed.owner ?? "";
  const history: Event[] = [{ at: received.toISOString(), kind: "received" }];
  if (owner) history.push({ at: later(received, 1).toISOString(), kind: "owner", owner });
  if (seed.status !== "new")
    history.push({ at: later(received, 3).toISOString(), kind: "quote", status: "estimating" });
  let reply: Reply | null = null;
  if (seed.amount && seed.repliedIn) {
    const sent = atTime(addBusinessDays(received, seed.repliedIn), "16:30");
    reply = {
      amount: seed.amount,
      days: seed.leadDays ?? 14,
      message: replyMessage,
      sentAt: sent.toISOString(),
    };
    history.push({ at: reply.sentAt, kind: "reply", amount: seed.amount });
    if (seed.closedIn && (seed.status === "won" || seed.status === "lost")) {
      const closed = atTime(addBusinessDays(sent, seed.closedIn), "10:15");
      history.push({ at: closed.toISOString(), kind: "quote", status: seed.status });
    }
  }
  return {
    id: quoteId(seed.no),
    receivedAt: received.toISOString(),
    status: seed.status,
    client: seedClients[seed.client],
    drawings: seed.drawings.map(([name, kilobytes]) => ({ name, size: kilobytes * 1024 })),
    parts: seed.parts.map(([name, material, quantity, finish]) => ({
      name,
      material,
      quantity,
      finish,
    })),
    due: seed.due,
    note: seed.note,
    owner,
    memo: "",
    reply,
    history,
  };
};

const seedVisit = (seed: SeedVisit, settings: Settings): Visit => {
  const today = startOfToday();
  const received = atTime(addDays(today, -seed.ago), seed.at);
  const owner = seed.owner ?? "";
  const date = addBusinessDays(today, seed.on);
  const history: Event[] = [{ at: received.toISOString(), kind: "received" }];
  if (owner) history.push({ at: later(received, 2).toISOString(), kind: "owner", owner });
  if (seed.status !== "new") {
    const decided = seed.status === "done" ? "confirmed" : seed.status;
    history.push({ at: later(received, 20).toISOString(), kind: "visit", status: decided });
  }
  if (seed.status === "done")
    history.push({ at: atTime(date, "16:00").toISOString(), kind: "visit", status: "done" });
  return {
    id: visitId(seed.no),
    receivedAt: received.toISOString(),
    status: seed.status,
    client: seedClients[seed.client],
    date: ymd(date),
    time: settings.visitTime,
    interests: seed.interests,
    people: seed.people,
    note: seed.note,
    owner,
    memo: "",
    history,
  };
};

const fresh = (): State => {
  const settings = defaultSettings;
  return {
    quotes: seedQuotes.map(seedQuote),
    visits: seedVisits.map((seed) => seedVisit(seed, settings)),
    settings,
    signedIn: false,
  };
};

const read = <T>(key: string, fallback: T): T => {
  try {
    const value = window.localStorage.getItem(PREFIX + key);
    return value == null ? fallback : (JSON.parse(value) as T);
  } catch {
    return fallback;
  }
};

const write = (key: string, value: unknown) => {
  try {
    window.localStorage.setItem(PREFIX + key, JSON.stringify(value));
  } catch {
    return;
  }
};

const save = (state: State) => {
  write("quotes", state.quotes);
  write("visits", state.visits);
  write("settings", state.settings);
  write("signedIn", state.signedIn);
};

const load = (): State => {
  const quotes = read<Quote[] | null>("quotes", null);
  const visits = read<Visit[] | null>("visits", null);
  const settings = read<Settings | null>("settings", null);
  if (!quotes || !visits || !settings) {
    const state = fresh();
    save(state);
    return state;
  }
  return { quotes, visits, settings, signedIn: read("signedIn", false) };
};

let current: State | null = null;
const listeners = new Set<() => void>();

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

const snapshot = () => {
  if (typeof window === "undefined") return null;
  if (!current) current = load();
  return current;
};

const commit = (next: State) => {
  current = next;
  save(next);
  for (const listener of listeners) listener();
};

const update = (change: (state: State) => Partial<State>) => {
  const state = snapshot();
  if (state) commit({ ...state, ...change(state) });
};

const now = () => new Date().toISOString();

const nextNumber = (ids: string[]) =>
  Math.max(0, ...ids.map((id) => Number(id.replace(/\D/g, "")) || 0)) + 1;

const ownerEvent = (owner: StaffId | ""): Event => ({ at: now(), kind: "owner", owner });

const touch = <T extends Request>(
  list: T[],
  ids: readonly string[],
  change: (item: T) => T | null,
): T[] =>
  list.map((item) => {
    if (!ids.includes(item.id)) return item;
    return change(item) ?? item;
  });

export type QuoteInput = Pick<Quote, "client" | "drawings" | "parts" | "due" | "note">;
export type VisitInput = Pick<Visit, "client" | "date" | "time" | "interests" | "people" | "note">;

export const officeActions = {
  signIn: () => update(() => ({ signedIn: true })),
  signOut: () => update(() => ({ signedIn: false })),
  addQuote: (input: QuoteInput) => {
    const state = snapshot();
    if (!state) return "";
    const id = quoteId(nextNumber(state.quotes.map((quote) => quote.id)));
    const at = now();
    const quote: Quote = {
      ...input,
      id,
      receivedAt: at,
      status: "new",
      owner: "",
      memo: "",
      reply: null,
      history: [{ at, kind: "received" }],
    };
    commit({ ...state, quotes: [quote, ...state.quotes] });
    return id;
  },
  addVisit: (input: VisitInput) => {
    const state = snapshot();
    if (!state) return "";
    const id = visitId(nextNumber(state.visits.map((visit) => visit.id)));
    const at = now();
    const visit: Visit = {
      ...input,
      id,
      receivedAt: at,
      status: "new",
      owner: "",
      memo: "",
      history: [{ at, kind: "received" }],
    };
    commit({ ...state, visits: [visit, ...state.visits] });
    return id;
  },
  setQuoteStatus: (ids: readonly string[], status: QuoteStatus) =>
    update((state) => ({
      quotes: touch(state.quotes, ids, (quote) =>
        quote.status === status
          ? null
          : { ...quote, status, history: [...quote.history, { at: now(), kind: "quote", status }] },
      ),
    })),
  setVisitStatus: (ids: readonly string[], status: VisitStatus) =>
    update((state) => ({
      visits: touch(state.visits, ids, (visit) =>
        visit.status === status
          ? null
          : { ...visit, status, history: [...visit.history, { at: now(), kind: "visit", status }] },
      ),
    })),
  setOwner: (kind: Kind, ids: readonly string[], owner: StaffId | "") =>
    update((state) => {
      const assign = <T extends Request>(item: T) =>
        item.owner === owner
          ? null
          : { ...item, owner, history: [...item.history, ownerEvent(owner)] };
      return kind === "quotes"
        ? { quotes: touch(state.quotes, ids, assign) }
        : { visits: touch(state.visits, ids, assign) };
    }),
  saveMemo: (kind: Kind, id: string, memo: string) =>
    update((state) =>
      kind === "quotes"
        ? { quotes: touch(state.quotes, [id], (quote) => ({ ...quote, memo })) }
        : { visits: touch(state.visits, [id], (visit) => ({ ...visit, memo })) },
    ),
  sendReply: (id: string, reply: Omit<Reply, "sentAt">) =>
    update((state) => ({
      quotes: touch(state.quotes, [id], (quote) => {
        const at = now();
        return {
          ...quote,
          status: "answered",
          reply: { ...reply, sentAt: at },
          history: [...quote.history, { at, kind: "reply", amount: reply.amount }],
        };
      }),
    })),
  saveSettings: (settings: Settings) => update(() => ({ settings })),
  reset: () => commit({ ...fresh(), signedIn: true }),
};

export const useOffice = () => useSyncExternalStore(subscribe, snapshot, () => null);
