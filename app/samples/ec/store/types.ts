export type CartLine = { id: string; color: string; size: string; qty: number };

export type Address = {
  name: string;
  kana: string;
  zip: string;
  pref: string;
  addr1: string;
  addr2: string;
  tel: string;
  main?: boolean;
};

export type User = {
  pw: string;
  name: string;
  kana: string;
  tel: string;
  since: string;
  news: boolean;
  addresses: Address[];
};

export type OrderItem = { id: string; color: string; size: string; qty: number; price: number };

export type Payment = "card" | "cvs" | "cod";

export type Channel = "web" | "phone";

export type Order = {
  no: string;
  at: string;
  status: string;
  email: string;
  name: string;
  items: OrderItem[];
  sub: number;
  discount: number;
  coupon: string;
  ship: number;
  cod: number;
  gift: number;
  giftWrap: boolean;
  total: number;
  pay: Payment;
  paid: boolean;
  channel: Channel;
  addr: Omit<Address, "kana" | "main">;
  delivery: { date: string; time: string };
  tracking: string;
  shippedAt: string;
};

export type NewOrder = Omit<Order, "no" | "at" | "status" | "paid" | "shippedAt" | "channel"> & {
  channel?: Channel;
};

export type ShippingZone = {
  id: string;
  name: string;
  prefs: string[];
  fee: number;
  days: number;
  free: boolean;
};

export type CodTier = { upTo: number; fee: number };

export type Settings = {
  zones: ShippingZone[];
  freeFrom: number;
  islandFee: number;
  islandDays: number;
  codTiers: CodTier[];
  payLimit: number;
  giftFee: number;
  cutoffHour: number;
  pickDays: number;
  slots: string[];
  methods: Payment[];
  cvsDays: number;
  capture: Capture;
  brands: string[];
  secure: boolean;
};

export type Capture = "order" | "ship";

export type CouponKind = "percent" | "yen" | "shipping";

export type Coupon = {
  code: string;
  name: string;
  kind: CouponKind;
  value: number;
  minimum: number;
  target: string;
  starts: string;
  ends: string;
  limit: number;
  once: boolean;
  members: boolean;
  active: boolean;
};

export type Destination = { pref: string; zip: string };

export type Quote = {
  zone: ShippingZone | null;
  island: string | null;
  fee: number;
  days: number;
  waived: boolean;
};

export type Totals = {
  sub: number;
  discount: number;
  ship: number;
  cod: number;
  gift: number;
  total: number;
  quote: Quote | null;
  overLimit: boolean;
};
