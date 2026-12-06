import { useEffect, useRef } from "react";
import { Link, Navigate, useLocation, useNavigate, useSearchParams } from "react-router";
import { AddressBook } from "../account/AddressBook";
import { AuthForms } from "../account/AuthForms";
import { OrderHistory } from "../account/OrderHistory";
import { PanelHeading } from "../account/PanelHeading";
import { ProfileForm } from "../account/ProfileForm";
import { WishList } from "../account/WishList";
import { Breadcrumb } from "../components/Breadcrumb";
import { Header } from "../components/Header";
import { PageTitle } from "../components/PageTitle";
import { PlainButton } from "../components/PlainButton";
import { Wrap } from "../components/Wrap";
import { accountPage as text } from "../content/account";
import { paths } from "../content/paths";
import { pageMeta } from "../lib/meta";
import { useShop } from "../store/ShopContext";
import type { Route } from "./+types/account";

const tabLink =
  "block border-b border-line py-2.5 text-13 current:font-medium max-md:border max-md:px-3 max-md:py-1.5 max-md:text-12";

export const meta = () => pageMeta(text.meta);

const [firstTab, ...restTabs] = text.tabs;
const tabPath = (id: string) => paths.account(id === firstTab.id ? "" : id);

export default function EcAccount({ params }: Route.ComponentProps) {
  const { loaded, auth } = useShop();
  const location = useLocation();
  const navigate = useNavigate();
  const [search] = useSearchParams();
  const registerEmail = useRef<HTMLInputElement | null>(null);
  const user = auth.user;
  const hash = location.hash.replace("#", "");
  const current = params.tab ? restTabs.find((item) => item.id === params.tab) : firstTab;
  const tab = current?.id;
  const next = search.get("next");

  useEffect(() => {
    if (loaded && !user && hash === "register") registerEmail.current?.focus();
  }, [loaded, user, hash]);

  const afterLogin = () => {
    if (next?.startsWith(paths.home)) {
      navigate(next);
      return;
    }
    navigate(paths.account(), { replace: true });
  };

  const logout = () => {
    auth.logout();
    navigate(paths.account(), { replace: true });
  };

  if (!current) return <Navigate to={paths.account()} replace />;

  const title = user ? text.memberTitle : text.guestTitle;
  return (
    <>
      <Header />
      <main className="pb-foot">
        <Wrap>
          <Breadcrumb items={[{ label: user ? text.memberCrumb : text.guestCrumb }]} />
          <PageTitle>{loaded ? title : text.guestTitle}</PageTitle>
          {loaded && !user && (
            <AuthForms
              onDone={afterLogin}
              emailRef={(element) => {
                registerEmail.current = element;
              }}
            />
          )}
          {user && (
            <div className="mt-3 grid grid-cols-side items-start gap-lay-wide max-md:grid-cols-one">
              <nav
                className="max-md:flex max-md:flex-wrap max-md:gap-1.5"
                aria-label={text.menuLabel}
              >
                {text.tabs.map((item) => (
                  <Link
                    key={item.id}
                    className={tabLink}
                    to={tabPath(item.id)}
                    aria-current={item.id === tab ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                ))}
                <PlainButton
                  type="button"
                  className="mt-4 flex py-2.5 text-12 text-mute max-md:mt-0 max-md:px-3 max-md:py-1.5"
                  onClick={logout}
                >
                  {text.logout}
                </PlainButton>
              </nav>
              <div>
                <section>
                  <PanelHeading>{current.label}</PanelHeading>
                  {tab === "orders" && <OrderHistory email={user.email} />}
                  {tab === "addr" && <AddressBook user={user} />}
                  {tab === "wish" && <WishList />}
                  {tab === "profile" && <ProfileForm key={user.email} user={user} />}
                </section>
              </div>
            </div>
          )}
        </Wrap>
      </main>
    </>
  );
}
