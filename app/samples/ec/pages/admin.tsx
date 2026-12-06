import { Navigate } from "react-router";
import { AdminLogin } from "../admin/AdminLogin";
import { screenKey, screens } from "../admin/screens";
import { AdminShell } from "../admin/shell/AdminShell";
import { adminPage as text } from "../content/admin";
import { officeSections } from "../content/office/nav";
import { paths } from "../content/paths";
import type { ChromeHandle } from "../lib/chrome";
import { pageMeta } from "../lib/meta";
import { useOffice } from "../store/office/OfficeContext";
import { useShop } from "../store/ShopContext";
import type { Route } from "./+types/admin";

export const meta = () => pageMeta(text.meta);

export const handle: ChromeHandle = { credit: false };

export default function EcAdmin({ params }: Route.ComponentProps) {
  const { loaded, admin } = useShop();
  const office = useOffice();
  const section = officeSections.find((item) => item.id === (params.section ?? ""));
  const page = section?.pages.find((item) => item.id === (params.page ?? ""));
  const Screen = section && page ? screens[screenKey(section.id, page.id)] : undefined;

  if (!section || !page || !Screen) return <Navigate to={paths.admin()} replace />;
  if (!loaded || !office.data) return <div className="min-h-svh bg-sidebar" />;
  if (!admin.signedIn) return <AdminLogin />;

  const parent = page.hidden ? section.pages[0] : undefined;
  const crumbs = [
    ...(section.id ? [{ label: section.label, to: paths.admin(section.id) }] : []),
    ...(parent && parent.label !== section.label
      ? [{ label: parent.label, to: paths.admin(section.id, parent.id) }]
      : []),
    { label: page.label },
  ].filter((crumb, i, all) => i === all.length - 1 || crumb.label !== page.label);

  return (
    <AdminShell section={section} page={page.id} crumbs={crumbs}>
      <Screen
        key={`${screenKey(section.id, page.id)}/${params.id ?? ""}`}
        title={page.label}
        id={params.id}
      />
    </AdminShell>
  );
}
