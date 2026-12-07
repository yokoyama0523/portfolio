import { Navigate, useNavigate } from "react-router";
import { AdminLogin } from "../admin/AdminLogin";
import { DayView } from "../admin/day/DayView";
import { ListView } from "../admin/list/ListView";
import { NewsEditor } from "../admin/news/NewsEditor";
import { NewsView } from "../admin/news/NewsView";
import { ReservationSheet } from "../admin/reservations/ReservationSheet";
import { SettingsView } from "../admin/settings/SettingsView";
import { AdminShell } from "../admin/shell/AdminShell";
import { useAdminScreen } from "../admin/useAdminScreen";
import { Skeleton } from "../components/ui/skeleton";
import { adminPage as text } from "../content/admin";
import { clinic as site } from "../content/clinic";
import type { ChromeHandle } from "../lib/chrome";
import { pageMeta } from "../lib/meta";
import { clinicActions, newNewsId, useClinic } from "../store/clinic";
import type { Route } from "./+types/admin";

export const meta = () => pageMeta(text.meta);

export const handle: ChromeHandle = { credit: false };

const viewOf = (id?: string) =>
  id ? text.views.find((view) => view.id === id && view.id !== "day") : text.views[0];

const noReservations: never[] = [];

export default function DentalAdmin({ params }: Route.ComponentProps) {
  const data = useClinic();
  const navigate = useNavigate();
  const screen = useAdminScreen(data?.reservations ?? noReservations);
  const view = viewOf(params.view);

  if (!view) return <Navigate to={site.paths.admin} replace />;
  if (!data || !screen.date)
    return (
      <div className="grid min-h-svh place-items-center bg-mist">
        <Skeleton className="h-64 w-login" />
      </div>
    );
  if (!data.signedIn) return <AdminLogin />;

  const signOut = () => {
    clinicActions.signOut();
    navigate(site.paths.admin);
  };

  return (
    <AdminShell
      current={view.id}
      crumbs={[{ label: text.brand, to: site.paths.admin }, { label: view.label }]}
      onSignOut={signOut}
    >
      {view.id === "day" && (
        <DayView
          title={view.label}
          description={view.description}
          date={screen.date}
          reservations={data.reservations}
          settings={data.settings}
          onDate={screen.setDate}
          onOpen={screen.openReservation}
          onNew={screen.openNew}
        />
      )}
      {view.id === "list" && (
        <ListView
          title={view.label}
          description={view.description}
          reservations={data.reservations}
          onOpen={screen.openFromList}
        />
      )}
      {view.id === "news" && (
        <NewsView
          title={view.label}
          description={view.description}
          news={data.news}
          onOpen={screen.openNews}
          onNew={() => screen.openNews(newNewsId(data.news))}
        />
      )}
      {view.id === "settings" && (
        <SettingsView title={view.label} description={view.description} settings={data.settings} />
      )}
      <ReservationSheet data={data} screen={screen} />
      {screen.newsId && (
        <NewsEditor
          key={screen.newsId}
          id={screen.newsId}
          news={data.news}
          onClose={screen.closeNews}
        />
      )}
    </AdminShell>
  );
}
