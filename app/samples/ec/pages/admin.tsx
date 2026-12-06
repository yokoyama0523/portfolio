import type { ComponentType } from "react";
import { Link, Navigate } from "react-router";
import { AdminLogin } from "../admin/AdminLogin";
import { FeaturePages } from "../admin/content/FeaturePages";
import { Posts } from "../admin/content/Posts";
import { CustomerDetail } from "../admin/customers/CustomerDetail";
import { CustomerList } from "../admin/customers/CustomerList";
import { Inquiries } from "../admin/customers/Inquiries";
import { Ranks } from "../admin/customers/Ranks";
import { Dashboard } from "../admin/Dashboard";
import { GlobalSearch } from "../admin/GlobalSearch";
import {
  ChartIcon,
  ClientsIcon,
  ExternalIcon,
  HomeIcon,
  LogoutIcon,
  MegaphoneIcon,
  OrdersIcon,
  PageIcon,
  SlidersIcon,
  TagIcon,
} from "../admin/Icons";
import { useNow } from "../admin/kit";
import { Coupons } from "../admin/marketing/Coupons";
import { Newsletters } from "../admin/marketing/Newsletters";
import { Segments } from "../admin/marketing/Segments";
import { Abandoned } from "../admin/orders/Abandoned";
import { OrderCreate } from "../admin/orders/OrderCreate";
import { OrderDetail } from "../admin/orders/OrderDetail";
import { OrderList } from "../admin/orders/OrderList";
import { Returns } from "../admin/orders/Returns";
import { Shipping } from "../admin/orders/Shipping";
import { readyToShip } from "../admin/orders/shipment";
import { Categories } from "../admin/products/Categories";
import { ProductEdit } from "../admin/products/ProductEdit";
import { ProductList } from "../admin/products/ProductList";
import { Restock } from "../admin/products/Restock";
import { Stock } from "../admin/products/Stock";
import { AccessReport } from "../admin/reports/AccessReport";
import { CustomerReport } from "../admin/reports/CustomerReport";
import { ProductReport } from "../admin/reports/ProductReport";
import { SalesReport } from "../admin/reports/SalesReport";
import { DataSettings } from "../admin/settings/DataSettings";
import { LegalSettings } from "../admin/settings/LegalSettings";
import { MailSettings } from "../admin/settings/MailSettings";
import { PaymentSettings } from "../admin/settings/PaymentSettings";
import { PolicySettings } from "../admin/settings/PolicySettings";
import { ShippingSettings } from "../admin/settings/ShippingSettings";
import { StaffSettings } from "../admin/settings/StaffSettings";
import { StoreSettings } from "../admin/settings/StoreSettings";
import { TaxSettings } from "../admin/settings/TaxSettings";
import { timeStamp } from "../admin/stats";
import { eyebrow, mute, secondary } from "../admin/ui";
import { adminPage as text } from "../content/admin";
import { shop } from "../content/catalog";
import { officeSections, officeShell } from "../content/office/nav";
import { orderStatus } from "../content/orderStatus";
import { paths } from "../content/paths";
import { pageMeta } from "../lib/meta";
import { useOffice } from "../store/office/OfficeContext";
import { useShop } from "../store/ShopContext";
import type { Route } from "./+types/admin";

const shell = "min-h-screen bg-admin-bg text-ink";
const navLink =
  "flex shrink-0 items-center gap-3 rounded-tab px-3 py-2 text-13 text-body-soft transition-colors duration-200 hover:bg-admin-bg hover:text-ink current:bg-admin-bg current:font-medium current:text-ink max-md:py-1.75";
const subLink =
  "flex items-center gap-2 rounded-tab py-1.5 pr-3 pl-10 text-12.5 text-mute transition-colors duration-200 hover:text-ink current:text-ink current:font-medium";
const footLink =
  "flex w-full items-center gap-3 rounded-tab px-3 py-2 text-12.5 text-mute transition-colors duration-200 hover:bg-admin-bg hover:text-ink";
const glyph = "size-4.25 shrink-0";
const count =
  "grid h-4.5 min-w-4.5 place-items-center rounded-pill bg-ink px-1.25 font-en text-10 font-normal text-w tabular-nums";

const icons: Record<string, ComponentType<{ className?: string }>> = {
  home: HomeIcon,
  orders: OrdersIcon,
  products: TagIcon,
  customers: ClientsIcon,
  marketing: MegaphoneIcon,
  content: PageIcon,
  reports: ChartIcon,
  settings: SlidersIcon,
};

const screens: Record<string, ComponentType> = {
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

const keyOf = (section: string, page: string) => [section, page].filter(Boolean).join("/");

export const meta = () => pageMeta(text.meta);

function Updated() {
  const now = useNow();
  return (
    <span className={`${mute} font-en tabular-nums max-md:hidden`}>
      {now ? text.updated(timeStamp(now.toISOString())) : ""}
    </span>
  );
}

function useCounts() {
  const { orders } = useShop();
  const office = useOffice();
  const data = office.data;
  return {
    orders: orders.all.filter((order) => order.status === orderStatus.received).length,
    "orders/shipping": orders.all.filter(readyToShip).length,
    "orders/returns": data?.returns.filter((item) => item.status === "requested").length ?? 0,
    "customers/inquiries": data?.inquiries.filter((item) => item.status === "open").length ?? 0,
  } as Record<string, number>;
}

export default function EcAdmin({ params }: Route.ComponentProps) {
  const { loaded, admin } = useShop();
  const office = useOffice();
  const counts = useCounts();
  const section = officeSections.find((item) => item.id === (params.section ?? ""));
  const page = section?.pages.find((item) => item.id === (params.page ?? ""));
  const Screen = section && page ? screens[keyOf(section.id, page.id)] : undefined;

  if (!section || !page || !Screen) return <Navigate to={paths.admin()} replace />;
  if (!loaded || !office.data) return <div className={shell} />;
  if (!admin.signedIn)
    return (
      <div className={shell}>
        <AdminLogin />
      </div>
    );

  const visiblePages = section.pages.filter((item) => !item.hidden);
  const isRoot = page.id === "";

  return (
    <div className={shell}>
      <div className="grid min-h-screen grid-cols-admin max-md:grid-cols-one">
        <aside className="sticky top-0 flex h-screen flex-col overflow-y-auto border-r border-line bg-w px-4 pt-7 pb-5 scrollbar-none max-md:static max-md:h-auto max-md:overflow-visible max-md:border-r-0 max-md:border-b max-md:px-3 max-md:pt-4 max-md:pb-2 print:hidden">
          <Link className="mb-8 grid gap-2 px-3 max-md:mb-3" to={paths.admin()}>
            <span className="-mr-logo font-display text-22 leading-none font-medium tracking-20 opsz-28">
              {shop.name}
            </span>
            <span className={eyebrow}>{text.brand}</span>
          </Link>
          <nav
            className="grid gap-0.5 max-md:flex max-md:overflow-x-auto max-md:scrollbar-none"
            aria-label={officeShell.navLabel}
          >
            {officeSections.map((item) => {
              const Glyph = icons[item.icon];
              const current = item.id === section.id;
              const badge = counts[item.id];
              return (
                <div key={item.id} className="grid gap-0.5 max-md:shrink-0">
                  <Link
                    className={navLink}
                    to={paths.admin(item.id)}
                    aria-current={current ? "page" : undefined}
                  >
                    <Glyph className={glyph} />
                    <span className="flex-1">{item.label}</span>
                    {badge > 0 && <b className={count}>{badge}</b>}
                  </Link>
                  {current && item.pages.filter((sub) => !sub.hidden).length > 1 && (
                    <ul className="mb-1.5 grid gap-px max-md:hidden">
                      {item.pages
                        .filter((sub) => !sub.hidden)
                        .map((sub) => {
                          const subBadge = sub.id ? counts[keyOf(item.id, sub.id)] : 0;
                          return (
                            <li key={sub.id}>
                              <Link
                                className={subLink}
                                to={paths.admin(item.id, sub.id)}
                                aria-current={sub.id === page.id ? "page" : undefined}
                              >
                                <span className="flex-1">{sub.label}</span>
                                {subBadge > 0 && (
                                  <span className="font-en text-11 tabular-nums">{subBadge}</span>
                                )}
                              </Link>
                            </li>
                          );
                        })}
                    </ul>
                  )}
                </div>
              );
            })}
          </nav>
          <div className="mt-auto grid gap-0.5 border-t border-line pt-4 max-md:hidden">
            <a className={footLink} href={paths.home} target="_blank" rel="noopener">
              <ExternalIcon className={glyph} />
              {text.openShop}
            </a>
            <button type="button" className={footLink} onClick={admin.signOut}>
              <LogoutIcon className={glyph} />
              {text.logout}
            </button>
            <div className="mt-3 flex items-center gap-3 px-3">
              <i className="grid size-avatar place-items-center rounded-circle bg-ink font-en text-11.5 text-w not-italic">
                {text.staff.initial}
              </i>
              <span className="grid">
                <span className="text-12.5">{text.staff.name}</span>
                <span className="font-en text-10.5 text-mute">{text.staff.role}</span>
              </span>
            </div>
          </div>
        </aside>
        <main className="min-w-0">
          <header className="sticky top-0 z-10 border-b border-line bg-header-bg backdrop-blur-header max-md:static print:hidden">
            <div className="mx-auto flex min-h-20 max-w-admin items-center justify-between gap-4 px-8 max-md:min-h-0 max-md:flex-wrap max-md:px-4 max-md:py-3">
              <div className="grid min-w-0 gap-1">
                <nav aria-label={officeShell.breadcrumb} className={`${mute} flex gap-1.5`}>
                  {isRoot ? (
                    <span className={eyebrow}>{section.label}</span>
                  ) : (
                    <>
                      <Link className="hover:text-ink" to={paths.admin(section.id)}>
                        {section.label}
                      </Link>
                      <span aria-hidden="true">›</span>
                    </>
                  )}
                </nav>
                <h1 className="truncate text-18 font-normal tracking-4">{page.label}</h1>
              </div>
              <div className="flex items-center gap-3 max-md:w-full">
                <Updated />
                <GlobalSearch />
                <a
                  className={`${secondary} max-md:hidden`}
                  href={paths.home}
                  target="_blank"
                  rel="noopener"
                >
                  <ExternalIcon className="size-3.5" />
                  {text.openShop}
                </a>
              </div>
            </div>
            {visiblePages.length > 1 && !page.hidden && (
              <nav
                className="flex gap-5 overflow-x-auto border-t border-line px-4 scrollbar-none md:hidden"
                aria-label={officeShell.pagesLabel(section.label)}
              >
                {visiblePages.map((sub) => (
                  <Link
                    key={sub.id}
                    className="-mb-px shrink-0 border-b border-transparent py-2.5 text-12.5 text-mute current:border-ink current:text-ink"
                    to={paths.admin(section.id, sub.id)}
                    aria-current={sub.id === page.id ? "page" : undefined}
                  >
                    {sub.label}
                  </Link>
                ))}
              </nav>
            )}
          </header>
          <div className="mx-auto max-w-admin px-8 py-7 max-md:px-3 max-md:py-4 print:max-w-none print:p-0">
            <Screen key={keyOf(section.id, page.id)} />
          </div>
        </main>
      </div>
    </div>
  );
}
