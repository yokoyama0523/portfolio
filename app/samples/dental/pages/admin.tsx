import { useCallback, useEffect, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router";
import { AdminLogin } from "../admin/AdminLogin";
import { DayView, type Slot } from "../admin/DayView";
import { Drawer } from "../admin/Drawer";
import { ListView } from "../admin/ListView";
import { NewsEditor } from "../admin/NewsEditor";
import { NewsView } from "../admin/NewsView";
import { SettingsView } from "../admin/SettingsView";
import { clinicActions, newNewsId, useClinic } from "../admin/store";
import { root } from "../admin/ui";
import { WindowMark } from "../components/Icons";
import { adminPage as text } from "../content/admin";
import { clinic as site } from "../content/clinic";
import { cx } from "../lib/cx";
import { startOfToday } from "../lib/dates";
import { pageMeta } from "../lib/meta";
import type { Route } from "./+types/admin";

export const meta = () => pageMeta(text.meta);

const [firstView, ...restViews] = text.views;
const viewPath = (id: string) =>
  id === firstView.id ? site.paths.admin : `${site.paths.admin}${id}/`;
const footLink = "cursor-pointer text-left text-ink-2 underline underline-offset-4";

const parse = (date: string) => {
  const [y, m, d] = date.split("-").map(Number);
  return new Date(y, m - 1, d);
};

export default function DentalAdmin({ params }: Route.ComponentProps) {
  const data = useClinic();
  const navigate = useNavigate();
  const view = params.view ? restViews.find((item) => item.id === params.view) : firstView;
  const [date, setDate] = useState<Date | null>(null);
  const [openId, setOpenId] = useState<string | null>(null);
  const [slot, setSlot] = useState<Slot | null>(null);
  const [newsId, setNewsId] = useState<string | null>(null);

  useEffect(() => setDate(startOfToday()), []);

  const close = useCallback(() => {
    setOpenId(null);
    setSlot(null);
  }, []);
  const closeNews = useCallback(() => setNewsId(null), []);
  const openReservation = (id: string) => {
    setSlot(null);
    setOpenId(id);
  };
  const openNew = (next: Slot) => {
    setOpenId(null);
    setSlot(next);
  };
  const created = (id: string) => {
    setSlot(null);
    setOpenId(id);
  };
  const openFromList = (id: string) => {
    const found = data?.reservations.find((r) => r.id === id);
    if (found) setDate(parse(found.date));
    openReservation(id);
  };

  if (!view) return <Navigate to={site.paths.admin} replace />;
  if (!data || !date) return <div className={root} />;
  if (!data.signedIn)
    return (
      <div className={root}>
        <AdminLogin />
      </div>
    );

  return (
    <div className={root}>
      <div className="grid min-h-screen grid-cols-admin max-md:grid-cols-1">
        <aside className="sticky top-0 flex h-screen flex-col gap-6 border-r border-r-line bg-paper px-4 py-6 max-md:static max-md:h-auto max-md:flex-row max-md:flex-wrap max-md:items-center max-md:gap-3 max-md:border-r-0 max-md:border-b max-md:border-b-line max-md:py-3">
          <p className="flex items-center gap-2.5 px-2">
            <WindowMark />
            <span>
              <b className="block font-min text-17 leading-tight font-semibold tracking-14">
                {site.name}
              </b>
              <small className="text-11 text-ink-2">{text.brand}</small>
            </span>
          </p>
          <nav
            className="grid gap-1 max-md:order-3 max-md:flex max-md:w-full max-md:overflow-x-auto"
            aria-label={text.navLabel}
          >
            {text.views.map((item) => (
              <Link
                key={item.id}
                to={viewPath(item.id)}
                className={cx(
                  "rounded-box px-3 py-2.25 max-md:whitespace-nowrap",
                  item.id === view.id ? "bg-ink text-white" : "hover:bg-mist",
                )}
                aria-current={item.id === view.id ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-auto grid gap-2 px-3 text-12 max-md:mt-0 max-md:ml-auto max-md:flex max-md:gap-3.5 max-md:px-0">
            <a className={footLink} href={site.paths.home} target="_blank" rel="noopener">
              {text.openSite}
            </a>
            <button
              type="button"
              className={footLink}
              onClick={() => {
                clinicActions.signOut();
                navigate(site.paths.admin);
              }}
            >
              {text.logout}
            </button>
          </div>
        </aside>
        <main className="min-w-0 px-8 pt-7 pb-16 max-md:px-4 max-md:pt-5 max-md:pb-12">
          <h1 className="mb-4.5 font-min text-22 leading-normal font-semibold tracking-12">
            {view.label}
          </h1>
          {view.id === "day" && (
            <DayView
              date={date}
              reservations={data.reservations}
              settings={data.settings}
              onDate={setDate}
              onOpen={openReservation}
              onNew={openNew}
            />
          )}
          {view.id === "list" && (
            <ListView reservations={data.reservations} onOpen={openFromList} />
          )}
          {view.id === "news" && (
            <NewsView news={data.news} onOpen={setNewsId} onNew={() => setNewsId(newNewsId())} />
          )}
          {view.id === "settings" && <SettingsView settings={data.settings} />}
        </main>
      </div>
      <Drawer data={data} openId={openId} slot={slot} onClose={close} onCreated={created} />
      {newsId && <NewsEditor key={newsId} id={newsId} news={data.news} onClose={closeNews} />}
    </div>
  );
}
