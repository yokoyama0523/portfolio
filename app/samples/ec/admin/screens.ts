import type { ComponentType } from "react";
import { FeaturePages } from "./content/FeaturePages";
import { Posts } from "./content/Posts";
import { CustomerDetail } from "./customers/CustomerDetail";
import { CustomerList } from "./customers/CustomerList";
import { Inquiries } from "./customers/Inquiries";
import { Ranks } from "./customers/Ranks";
import { Dashboard } from "./Dashboard";
import { Coupons } from "./marketing/Coupons";
import { NewsletterCompose } from "./marketing/NewsletterCompose";
import { NewsletterEdit } from "./marketing/NewsletterEdit";
import { Newsletters } from "./marketing/Newsletters";
import { Segments } from "./marketing/Segments";
import { Abandoned } from "./orders/Abandoned";
import { OrderCreate } from "./orders/OrderCreate";
import { OrderDetail } from "./orders/OrderDetail";
import { OrderList } from "./orders/OrderList";
import { Returns } from "./orders/Returns";
import { Shipping } from "./orders/Shipping";
import { Categories } from "./products/Categories";
import { ProductEdit } from "./products/ProductEdit";
import { ProductList } from "./products/ProductList";
import { Restock } from "./products/Restock";
import { Stock } from "./products/Stock";
import { AccessReport } from "./reports/AccessReport";
import { CustomerReport } from "./reports/CustomerReport";
import { ProductReport } from "./reports/ProductReport";
import { SalesReport } from "./reports/SalesReport";
import { DataSettings } from "./settings/DataSettings";
import { LegalSettings } from "./settings/LegalSettings";
import { MailSettings } from "./settings/MailSettings";
import { PaymentSettings } from "./settings/PaymentSettings";
import { PolicySettings } from "./settings/PolicySettings";
import { ShippingSettings } from "./settings/ShippingSettings";
import { StaffSettings } from "./settings/StaffSettings";
import { StoreSettings } from "./settings/StoreSettings";
import { TaxSettings } from "./settings/TaxSettings";

export type ScreenProps = { title: string; id?: string };

export const screens: Record<string, ComponentType<ScreenProps>> = {
  "": Dashboard,
  orders: OrderList,
  "orders/shipping": Shipping,
  "orders/returns": Returns,
  "orders/abandoned": Abandoned,
  "orders/new": OrderCreate,
  "orders/detail": OrderDetail,
  products: ProductList,
  "products/stock": Stock,
  "products/categories": Categories,
  "products/restock": Restock,
  "products/edit": ProductEdit,
  customers: CustomerList,
  "customers/inquiries": Inquiries,
  "customers/ranks": Ranks,
  "customers/detail": CustomerDetail,
  marketing: Newsletters,
  "marketing/segments": Segments,
  "marketing/coupons": Coupons,
  "marketing/newsletter": NewsletterEdit,
  "marketing/compose": NewsletterCompose,
  content: Posts,
  "content/pages": FeaturePages,
  reports: SalesReport,
  "reports/products": ProductReport,
  "reports/customers": CustomerReport,
  "reports/access": AccessReport,
  settings: StoreSettings,
  "settings/legal": LegalSettings,
  "settings/shipping": ShippingSettings,
  "settings/payments": PaymentSettings,
  "settings/tax": TaxSettings,
  "settings/mail": MailSettings,
  "settings/staff": StaffSettings,
  "settings/policies": PolicySettings,
  "settings/data": DataSettings,
};

export const screenKey = (section: string, page: string) =>
  [section, page].filter(Boolean).join("/");
