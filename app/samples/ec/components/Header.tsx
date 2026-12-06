import { HeartIcon, SearchIcon, ShoppingBagIcon, UserIcon } from "lucide-react";
import { useRef, useState } from "react";
import { Link } from "react-router";
import { shop } from "../content/catalog";
import { paths } from "../content/paths";
import { shell } from "../content/shell";
import { useBump } from "../hooks/useBump";
import { useScrollState } from "../hooks/useScrollState";
import { useShop } from "../store/ShopContext";
import { CountBadge } from "./CountBadge";
import { MenuSheet } from "./MenuSheet";
import { PlainButton } from "./PlainButton";

const glyph = "size-4.75";
const stroke = 1.5;
const tool = "relative grid size-10 place-items-center max-md:w-9";
const line =
  "before:absolute before:top-0 before:left-0 before:h-px before:w-full before:bg-current before:transition-burger before:duration-500 before:ease-lux after:absolute after:bottom-0 after:left-0 after:h-px after:w-burger after:bg-current after:transition-burger after:duration-500 after:ease-lux group-hover/burger:after:w-full group-data-open/hd:before:translate-y-1 group-data-open/hd:before:rotate-45 group-data-open/hd:after:w-full group-data-open/hd:after:-translate-y-1 group-data-open/hd:after:-rotate-45 motion-reduce:before:transition-none motion-reduce:after:transition-none";

export function Header({ minimal = false, over = false }: { minimal?: boolean; over?: boolean }) {
  const { cart, wish, auth } = useShop();
  const [open, setOpen] = useState(false);
  const search = useRef<HTMLInputElement>(null);
  const scroll = useScrollState();
  const bump = useBump(cart.count);

  const openSearch = () => {
    setOpen(true);
    window.setTimeout(() => search.current?.focus(), 0);
  };

  return (
    <>
      <header
        className="group/hd sticky top-0 z-40 border-b border-line bg-header-bg backdrop-blur-header transition-header duration-500 ease-out-lux data-hide:-translate-y-full data-hide:focus-within:translate-none data-open:z-60 data-over:border-b-transparent data-over:bg-transparent data-over:text-w data-over:backdrop-filter-none motion-reduce:transition-none"
        data-open={open || undefined}
        data-hide={(!open && scroll.hidden) || undefined}
        data-over={(over && !open && scroll.top) || undefined}
      >
        <div className="mx-auto grid h-17 max-w-bar grid-cols-header items-center px-gut max-md:h-14.5">
          <div className="flex items-center gap-1.5">
            <PlainButton
              type="button"
              className="group/burger flex h-10 items-center gap-3 pr-2 text-12 tracking-14"
              aria-expanded={open}
              onClick={() => setOpen(!open)}
            >
              <span className={`relative h-2.25 w-5.5 ${line}`} aria-hidden="true" />
              <span className="sr-only">{open ? shell.closeLabel : shell.menuLabel}</span>
            </PlainButton>
            {!minimal && (
              <PlainButton
                type="button"
                className="grid size-10 place-items-center max-md:w-9"
                aria-label={shell.search.label}
                onClick={openSearch}
              >
                <SearchIcon className={glyph} strokeWidth={stroke} />
              </PlainButton>
            )}
          </div>
          <Link
            className="-mr-logo font-display text-28 leading-none font-medium tracking-20 opsz-28 max-md:-mr-logo-md max-md:text-22 max-md:tracking-22"
            to={paths.home}
            onClick={() => setOpen(false)}
          >
            {shop.name}
          </Link>
          <div className="flex justify-end gap-0.5">
            {!minimal && (
              <>
                <Link className={tool} to={paths.account()} aria-label={shell.tools.account}>
                  <UserIcon className={glyph} strokeWidth={stroke} />
                  <span className="absolute -bottom-0.5 text-9 whitespace-nowrap text-mute group-data-over/hd:text-on-photo-soft max-md:hidden">
                    {auth.user?.name.split(" ")[0] ?? ""}
                  </span>
                </Link>
                <Link className={tool} to={paths.account("wish")} aria-label={shell.tools.wish}>
                  <HeartIcon className={glyph} strokeWidth={stroke} />
                  {wish.ids.length > 0 && <CountBadge>{wish.ids.length}</CountBadge>}
                </Link>
              </>
            )}
            <Link className={tool} to={paths.cart} aria-label={shell.tools.cart}>
              <ShoppingBagIcon className={glyph} strokeWidth={stroke} />
              {cart.count > 0 && (
                <CountBadge key={bump} bump={bump > 0}>
                  {cart.count}
                </CountBadge>
              )}
            </Link>
          </div>
        </div>
      </header>
      <MenuSheet open={open} onOpenChange={setOpen} minimal={minimal} searchRef={search} />
    </>
  );
}
