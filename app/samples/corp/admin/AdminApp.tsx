import { Navigate, useNavigate } from "react-router";
import { adminPage, adminSections } from "../content/admin";
import { paths } from "../content/paths";
import { type OfficeData, officeActions, useOffice } from "../store/office";
import { AdminLoading } from "./AdminLoading";
import { AdminLogin } from "./AdminLogin";
import { Dashboard } from "./dashboard/Dashboard";
import { NotFound } from "./NotFound";
import { QuoteDetail } from "./quotes/QuoteDetail";
import { QuoteList } from "./quotes/QuoteList";
import { SettingsView } from "./settings/SettingsView";
import { AdminShell } from "./shell/AdminShell";
import { VisitDetail } from "./visits/VisitDetail";
import { VisitList } from "./visits/VisitList";

type Section = (typeof adminSections)[number];

const sectionOf = (id = "") => adminSections.find((section) => section.id === id);

const detailSections = ["quotes", "visits"];

function Screen({ section, id, data }: { section: Section; id?: string; data: OfficeData }) {
  const back = paths.admin(section.id);
  if (section.id === "quotes" && id) {
    const quote = data.quotes.find((item) => item.id === id);
    return quote ? <QuoteDetail quote={quote} data={data} /> : <NotFound id={id} back={back} />;
  }
  if (section.id === "visits" && id) {
    const visit = data.visits.find((item) => item.id === id);
    return visit ? <VisitDetail visit={visit} data={data} /> : <NotFound id={id} back={back} />;
  }
  const props = { title: section.label, description: section.description, data };
  if (section.id === "quotes") return <QuoteList {...props} />;
  if (section.id === "visits") return <VisitList {...props} />;
  if (section.id === "settings") return <SettingsView {...props} />;
  return <Dashboard title={section.label} data={data} />;
}

type Props = { section?: string; id?: string };

export function AdminApp({ section: sectionId, id }: Props) {
  const data = useOffice();
  const navigate = useNavigate();
  const section = sectionOf(sectionId);

  if (!section || (id && !detailSections.includes(section.id)))
    return <Navigate to={paths.admin()} replace />;
  if (!data) return <AdminLoading />;
  if (!data.signedIn) return <AdminLogin />;

  const crumbs = [
    { label: adminPage.brand, to: paths.admin() },
    { label: section.label, to: id ? paths.admin(section.id) : undefined },
    ...(id ? [{ label: id }] : []),
  ];

  const signOut = () => {
    officeActions.signOut();
    navigate(paths.admin());
  };

  return (
    <AdminShell current={section.id} crumbs={crumbs} onSignOut={signOut}>
      <Screen key={`${section.id}/${id ?? ""}`} section={section} id={id} data={data} />
    </AdminShell>
  );
}
