import { AdminApp } from "../admin/AdminApp";
import { adminPage } from "../content/admin";
import type { ChromeHandle } from "../lib/chrome";
import { pageMeta } from "../lib/meta";
import type { Route } from "./+types/admin";

export const meta = () => pageMeta(adminPage.meta);

export const handle: ChromeHandle = { admin: true };

export default function CorpAdmin({ params }: Route.ComponentProps) {
  return <AdminApp section={params.section} id={params.id} />;
}
