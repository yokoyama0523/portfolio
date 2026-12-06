import { type KeyboardEvent, useId, useState } from "react";
import { Link, useNavigate } from "react-router";
import { image } from "../assets";
import { Img } from "../components/Img";
import { products } from "../content/catalog";
import { officeShell } from "../content/office/nav";
import { paths } from "../content/paths";
import { useOffice } from "../store/office/OfficeContext";
import { yen } from "../store/pricing";
import { useShop } from "../store/ShopContext";
import { SearchIcon } from "../ui/Icons";
import { initialOf, newestFirst } from "./stats";
import { avatar, control, mute, thumb } from "./ui";

const LIMIT = 4;
const hit =
  "grid grid-cols-hit items-center gap-3 px-4 py-2 text-12.5 transition-colors hover:bg-admin-row focus-visible:bg-admin-row focus-visible:outline-none";
const group = "border-t border-line py-1.5 first:border-t-0";
const groupHead = "px-4 pt-1.5 pb-1 text-11 text-mute";

export function GlobalSearch() {
  const { orders, users } = useShop();
  const office = useOffice();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const listId = useId();
  const keyword = query.trim().toLowerCase();
  const has = (...values: string[]) => values.join(" ").toLowerCase().includes(keyword);

  const orderHits = keyword
    ? newestFirst(orders.all)
        .filter((order) => has(order.no, order.name, order.email))
        .slice(0, LIMIT)
    : [];
  const customerHits = keyword
    ? Object.entries(users)
        .filter(([email, user]) => has(email, user.name, user.kana))
        .slice(0, LIMIT)
    : [];
  const productHits = keyword
    ? products
        .filter((product) =>
          has(product.name, office.data?.products[product.id]?.code ?? "", product.category),
        )
        .slice(0, LIMIT)
    : [];
  const none = keyword && !orderHits.length && !customerHits.length && !productHits.length;

  const close = () => {
    setOpen(false);
    setQuery("");
  };
  const onKey = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Escape") close();
    if (event.key === "Enter" && keyword) {
      navigate(paths.admin("orders", "", `q=${encodeURIComponent(query.trim())}`));
      close();
    }
  };

  return (
    <div className="relative w-search max-md:w-full">
      <SearchIcon className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-mute" />
      <input
        className={`${control} w-full pl-8.5`}
        type="search"
        role="combobox"
        aria-expanded={open && keyword !== ""}
        aria-controls={listId}
        aria-label={officeShell.search}
        placeholder={officeShell.search}
        value={query}
        onChange={(event) => {
          setQuery(event.target.value);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onBlur={(event) => {
          if (!event.currentTarget.parentElement?.contains(event.relatedTarget)) setOpen(false);
        }}
        onKeyDown={onKey}
      />
      {open && keyword && (
        <div
          id={listId}
          className="absolute top-full right-0 z-20 mt-1.5 max-h-modal w-pop max-w-full overflow-auto rounded-card border border-line bg-w py-1 shadow-float"
        >
          {none && <p className={`${mute} px-4 py-4`}>{officeShell.searchEmpty}</p>}
          {orderHits.length > 0 && (
            <div className={group}>
              <p className={groupHead}>{officeShell.searchGroups.orders}</p>
              {orderHits.map((order) => (
                <Link
                  key={order.no}
                  className={hit}
                  to={paths.admin("orders", "detail", `no=${order.no}`)}
                  onClick={close}
                >
                  <i className={avatar}>{initialOf(order.name)}</i>
                  <span className="grid min-w-0">
                    <span className="font-en tracking-2">{order.no}</span>
                    <span className={`${mute} truncate`}>{order.name}</span>
                  </span>
                  <span className="font-en tabular-nums">{yen(order.total)}</span>
                </Link>
              ))}
            </div>
          )}
          {customerHits.length > 0 && (
            <div className={group}>
              <p className={groupHead}>{officeShell.searchGroups.customers}</p>
              {customerHits.map(([email, user]) => (
                <Link
                  key={email}
                  className={hit}
                  to={paths.admin("customers", "detail", `email=${encodeURIComponent(email)}`)}
                  onClick={close}
                >
                  <i className={avatar}>{initialOf(user.name)}</i>
                  <span className="grid min-w-0">
                    <span>{user.name}</span>
                    <span className={`${mute} truncate font-en`}>{email}</span>
                  </span>
                  <span />
                </Link>
              ))}
            </div>
          )}
          {productHits.length > 0 && (
            <div className={group}>
              <p className={groupHead}>{officeShell.searchGroups.products}</p>
              {productHits.map((product) => (
                <Link
                  key={product.id}
                  className={hit}
                  to={paths.admin("products", "edit", `id=${product.id}`)}
                  onClick={close}
                >
                  <Img className={`w-8 ${thumb}`} image={image(product.variants[0].images[0])} />
                  <span className="grid min-w-0">
                    <span className="truncate font-en tracking-2">{product.name}</span>
                    <span className={`${mute} font-en`}>
                      {office.data?.products[product.id]?.code}
                    </span>
                  </span>
                  <span className="font-en tabular-nums">{yen(product.price)}</span>
                </Link>
              ))}
            </div>
          )}
          {orderHits.length > 0 && (
            <p className={`${mute} border-t border-line px-4 pt-2 pb-1.5`}>
              {officeShell.searchMore}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
