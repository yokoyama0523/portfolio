import type { SegmentId } from "../../content/office/marketing";
import type { Coupon, OrderItem } from "../types";

export type ReturnStatus = "requested" | "awaiting" | "inspecting" | "done" | "declined";

export type ReturnKind = "refund" | "exchange";

export type ReturnLine = OrderItem & { swap: string };

export type ReturnRequest = {
  id: string;
  orderNo: string;
  email: string;
  name: string;
  kind: ReturnKind;
  reason: string;
  lines: ReturnLine[];
  refund: number;
  status: ReturnStatus;
  at: string;
  note: string;
  tracking: string;
};

export type CheckoutStep = "cart" | "address" | "delivery" | "payment";

export type AbandonedCart = {
  id: string;
  at: string;
  email: string;
  name: string;
  lines: OrderItem[];
  step: CheckoutStep;
  device: "mobile" | "desktop";
  remindedAt: string;
  recoveredNo: string;
};

export type InquiryStatus = "open" | "pending" | "closed";

export type InquiryMessage = { from: "customer" | "staff"; at: string; body: string; by: string };

export type Inquiry = {
  id: string;
  at: string;
  email: string;
  name: string;
  topic: string;
  orderNo: string;
  subject: string;
  status: InquiryStatus;
  assignee: string;
  messages: InquiryMessage[];
};

export type NewsletterStatus = "sent" | "scheduled" | "draft";

export type Newsletter = {
  id: string;
  subject: string;
  segment: SegmentId;
  status: NewsletterStatus;
  at: string;
  recipients: number;
  opens: number;
  clicks: number;
  sales: number;
  body: string;
};

export type PublishStatus = "published" | "scheduled" | "draft";

export type Post = {
  id: string;
  title: string;
  category: string;
  at: string;
  status: PublishStatus;
  body: string;
};

export type FeaturePage = {
  id: string;
  title: string;
  slug: string;
  status: PublishStatus;
  updated: string;
  description: string;
  body: string;
};

export type Staff = {
  id: string;
  name: string;
  email: string;
  role: string;
  lastSeen: string;
  twoFactor: boolean;
  active: boolean;
};

export type Role = { id: string; name: string; scopes: string[] };

export type StoreProfile = Record<string, string>;

export type TaxSettings = {
  rate: number;
  reduced: number;
  display: "included" | "excluded";
  rounding: "floor" | "round" | "ceil";
  invoice: string;
};

export type MailTemplate = { id: string; subject: string; body: string; enabled: boolean };

export type Policy = { id: string; body: string; updated: string };

export type Rank = { id: string; name: string; threshold: number; perks: string };

export type CategorySetting = { id: string; name: string; ja: string; visible: boolean };

export type RestockRequest = {
  id: string;
  productId: string;
  color: string;
  size: string;
  email: string;
  at: string;
  notifiedAt: string;
};

export type OrderLog = { id: string; no: string; at: string; kind: string; text: string };

export type CustomerNote = { memo: string; tags: string[] };

export type ProductStatus = "active" | "draft" | "hidden" | "preorder";

export type ProductMeta = {
  name: string;
  price: number;
  category: string;
  description: string;
  material: string;
  madeIn: string;
  care: string;
  status: ProductStatus;
  code: string;
  cost: number;
  tags: string[];
  seoTitle: string;
  seoDescription: string;
  updated: string;
};

export type Office = {
  returns: ReturnRequest[];
  abandoned: AbandonedCart[];
  inquiries: Inquiry[];
  coupons: Coupon[];
  newsletters: Newsletter[];
  posts: Post[];
  pages: FeaturePage[];
  staff: Staff[];
  roles: Role[];
  profile: StoreProfile;
  legal: StoreProfile;
  tax: TaxSettings;
  mails: MailTemplate[];
  policies: Policy[];
  ranks: Rank[];
  categories: CategorySetting[];
  restock: RestockRequest[];
  logs: OrderLog[];
  notes: Record<string, CustomerNote>;
  products: Record<string, ProductMeta>;
};
