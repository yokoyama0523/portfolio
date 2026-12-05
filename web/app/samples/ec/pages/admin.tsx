import { useCallback, useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { sampleMeta } from "~/samples/shared/meta";
import { AdminLogin } from "../admin/AdminLogin";
import { CustomersView } from "../admin/CustomersView";
import { Dashboard } from "../admin/Dashboard";
import { OrderDrawer } from "../admin/OrderDrawer";
import { OrdersView } from "../admin/OrdersView";
import { SettingsView } from "../admin/SettingsView";
import { StockView } from "../admin/StockView";
import { adminPage as text } from "../content/admin";
import { shop } from "../content/catalog";
import { paths } from "../content/paths";
import { useShop } from "../store/ShopContext";
import { note } from "../ui";

const shell = "min-h-screen bg-admin-bg";
const sideLink = "flex px-3 py-1 text-12 text-side-mute hover:text-w";

export const meta = () => sampleMeta("ec", text.meta);

const [firstView] = text.views;
const pad = (value: number) => String(value).padStart(2, "0");
const stampOf = (date: Date) =>
  `${date.getFullYear()}/${date.getMonth() + 1}/${date.getDate()} ${pad(date.getHours())}:${pad(date.getMinutes())}`;

function Updated() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => setNow(new Date()), []);
  return <span className={note}>{now ? text.updated(stampOf(now)) : ""}</span>;
}

export default function EcAdmin() {
  const { loaded, admin, orders } = useShop();
  const location = useLocation();
  const view = text.views.find((item) => item.id === location.hash.replace("#", "")) ?? firstView;
  const navigate = useNavigate();
  const [selected, setSelected] = useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const open = (no: string) => {
    setSelected(no);
    setDrawerOpen(true);
  };
  const openFromDashboard = (no: string) => {
    navigate({ hash: "orders" });
    open(no);
  };
  const close = useCallback(() => setDrawerOpen(false), []);

  if (!loaded) return <div className={shell} />;
  if (!admin.signedIn)
    return (
      <div className={shell}>
        <AdminLogin />
      </div>
    );

  return (
    <div className={shell}>
      <div className="grid min-h-screen grid-cols-admin max-md:grid-cols-one">
        <aside className="sticky top-0 h-screen bg-side px-4 py-5 text-side-text max-md:static max-md:h-auto max-md:p-3">
          <div className="-mr-logo px-2.5 pt-1.5 pb-4.5 font-display text-16 leading-none font-medium tracking-20 text-w opsz-28 max-md:-mr-logo-md max-md:tracking-22">
            {shop.name}
          </div>
          <nav className="max-md:flex max-md:flex-wrap max-md:gap-1" aria-label={text.navLabel}>
            {text.views.map((item) => (
              <Link
                key={item.id}
                className="flex items-center gap-2.5 rounded-tab px-3 py-2.5 text-13 text-side-mute hover:text-w current:bg-side-active current:text-w"
                to={{ hash: item.id }}
                aria-current={item.id === view.id ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="absolute right-4 bottom-5 left-4 text-11 text-side-dim max-md:hidden">
            <a className={sideLink} href={paths.home} target="_blank" rel="noopener">
              {text.openShop}
            </a>
            <button type="button" className={sideLink} onClick={admin.signOut}>
              {text.logout}
            </button>
          </div>
        </aside>
        <main className="px-7 py-6 max-md:p-4">
          <div className="mb-5 flex items-center justify-between">
            <h1 className="text-18 font-medium">{view.label}</h1>
            <Updated key={view.id} />
          </div>
          {view.id === "dash" && <Dashboard onOpen={openFromDashboard} />}
          {view.id === "orders" && <OrdersView onOpen={open} />}
          {view.id === "stock" && <StockView />}
          {view.id === "customers" && <CustomersView />}
          {view.id === "settings" && <SettingsView />}
        </main>
      </div>
      <OrderDrawer
        order={orders.all.find((order) => order.no === selected) ?? null}
        open={drawerOpen}
        onClose={close}
      />
    </div>
  );
}
