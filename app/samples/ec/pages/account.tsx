import { useEffect, useRef } from "react";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router";
import { sampleMeta } from "~/samples/shared/meta";
import { AddressBook } from "../account/AddressBook";
import { AuthForms } from "../account/AuthForms";
import { OrderHistory } from "../account/OrderHistory";
import { ProfileForm } from "../account/ProfileForm";
import { heading } from "../account/ui";
import { WishList } from "../account/WishList";
import { Breadcrumb } from "../components/Breadcrumb";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";
import { accountPage as text } from "../content/account";
import { paths } from "../content/paths";
import { useShop } from "../store/ShopContext";
import { title as titleClass, wrap } from "../ui";

const tabLink =
  "block border-b border-line py-2.5 text-13 current:font-medium max-md:border max-md:px-3 max-md:py-1.5 max-md:text-12";

export const meta = () => sampleMeta("ec", text.meta);

const [firstTab] = text.tabs;

export default function EcAccount() {
  const { loaded, auth } = useShop();
  const location = useLocation();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const registerEmail = useRef<HTMLInputElement | null>(null);
  const user = auth.user;
  const hash = location.hash.replace("#", "");
  const tab = text.tabs.find((item) => item.id === hash)?.id ?? firstTab.id;
  const next = params.get("next");

  useEffect(() => {
    if (loaded && !user && hash === "register") registerEmail.current?.focus();
  }, [loaded, user, hash]);

  const afterLogin = () => {
    if (next?.startsWith(paths.home)) {
      navigate(next);
      return;
    }
    navigate(paths.account(firstTab.id), { replace: true });
  };

  const logout = () => {
    auth.logout();
    navigate(paths.account(), { replace: true });
  };

  const title = user ? text.memberTitle(user.name) : text.guestTitle;
  return (
    <>
      <Header />
      <main className={wrap}>
        <Breadcrumb items={[{ label: user ? text.memberCrumb : text.guestCrumb }]} />
        <h1 className={titleClass}>{loaded ? title : text.guestTitle}</h1>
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
                  to={paths.account(item.id)}
                  aria-current={item.id === tab ? "page" : undefined}
                >
                  {item.label}
                </Link>
              ))}
              <button
                type="button"
                className="mt-4 block py-2.5 text-12 text-mute max-md:mt-0 max-md:px-3 max-md:py-1.5"
                onClick={logout}
              >
                {text.logout}
              </button>
            </nav>
            <div>
              <section>
                <h2 className={heading}>{text.tabs.find((item) => item.id === tab)?.label}</h2>
                {tab === "orders" && <OrderHistory email={user.email} />}
                {tab === "addr" && <AddressBook user={user} />}
                {tab === "wish" && <WishList />}
                {tab === "profile" && <ProfileForm key={user.email} user={user} />}
              </section>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
