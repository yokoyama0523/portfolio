import { useEffect, useRef, useState } from "react";
import { Form, Link, useLocation, useSearchParams } from "react-router";
import { shop } from "../content/catalog";
import { paths } from "../content/paths";
import { shell } from "../content/shell";
import { useHydrated } from "../lib/useHydrated";
import { useShop } from "../store/ShopContext";
import { hidden, logo } from "../ui";
import { BagIcon, HeartIcon, SearchIcon, UserIcon } from "../ui/Icons";

const HIDE_AFTER_PX = 160;
const OVER_UNTIL_PX = 24;
const JITTER_PX = 6;
const MENU_ID = "ec-menu";

const glyph = "size-4.75";
const badge =
  "absolute top-1.25 right-0.75 grid h-3.75 min-w-3.75 place-items-center rounded-badge bg-ink px-1 text-9.5 font-medium text-w transition-button duration-500 group-data-over/hd:bg-w group-data-over/hd:text-ink";
const tool = "relative grid size-10 place-items-center max-md:w-9";
const line =
  "before:absolute before:top-0 before:left-0 before:h-px before:w-full before:bg-current before:transition-burger before:duration-500 before:ease-lux after:absolute after:bottom-0 after:left-0 after:h-px after:w-burger after:bg-current after:transition-burger after:duration-500 after:ease-lux group-hover/burger:after:w-full group-data-open/hd:before:translate-y-1 group-data-open/hd:before:rotate-45 group-data-open/hd:after:w-full group-data-open/hd:after:-translate-y-1 group-data-open/hd:after:-rotate-45 motion-reduce:before:transition-none motion-reduce:after:transition-none";

export function Header({ minimal = false, over = false }: { minimal?: boolean; over?: boolean }) {
  const { cart, wish, auth } = useShop();
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const [params] = useSearchParams();
  const hydrated = useHydrated();
  const search = useRef<HTMLInputElement>(null);
  const here = location.pathname + (hydrated ? location.search : "");
  const scroll = useScrollState();
  const bump = useBump(cart.count);

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.classList.add("overflow-hidden");
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      root.classList.remove("overflow-hidden");
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const openSearch = () => {
    setOpen(true);
    window.setTimeout(() => search.current?.focus(), 0);
  };

  return (
    <>
      <header
        className="group/hd sticky top-0 z-40 border-b border-line bg-header-bg backdrop-blur-header transition-header duration-500 ease-out-lux data-hide:-translate-y-full data-hide:focus-within:translate-none data-over:border-b-transparent data-over:bg-transparent data-over:text-w data-over:backdrop-filter-none motion-reduce:transition-none"
        data-open={open || undefined}
        data-hide={(!open && scroll.hidden) || undefined}
        data-over={(over && !open && scroll.top) || undefined}
      >
        <div className="mx-auto grid h-17 max-w-bar grid-cols-header items-center px-gut max-md:h-14.5">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              className="group/burger flex h-10 items-center gap-3 pr-2 text-12 tracking-14"
              aria-expanded={open}
              aria-controls={MENU_ID}
              onClick={() => setOpen(!open)}
            >
              <span className={`relative h-2.25 w-5.5 ${line}`} aria-hidden="true" />
              <span className={`${hidden} max-md:hidden`}>
                {open ? shell.closeLabel : shell.menuLabel}
              </span>
            </button>
            {!minimal && (
              <button
                type="button"
                className="grid size-10 place-items-center max-md:w-9"
                aria-label={shell.search.label}
                onClick={openSearch}
              >
                <SearchIcon className={glyph} />
              </button>
            )}
          </div>
          <Link className={logo} to={paths.home} onClick={() => setOpen(false)}>
            {shop.name}
          </Link>
          <div className="flex justify-end gap-0.5">
            {!minimal && (
              <>
                <Link className={tool} to={paths.account()} aria-label={shell.tools.account}>
                  <UserIcon className={glyph} />
                  <span className="absolute -bottom-0.5 text-9 whitespace-nowrap text-mute group-data-over/hd:text-on-photo-soft max-md:hidden">
                    {auth.user?.name.split(" ")[0] ?? ""}
                  </span>
                </Link>
                <Link className={tool} to={paths.account("wish")} aria-label={shell.tools.wish}>
                  <HeartIcon className={glyph} />
                  {wish.ids.length > 0 && <b className={badge}>{wish.ids.length}</b>}
                </Link>
              </>
            )}
            <Link className={tool} to={paths.cart} aria-label={shell.tools.cart}>
              <BagIcon className={glyph} />
              {cart.count > 0 && (
                <b key={bump} className={bump ? `${badge} motion-safe:animate-bump` : badge}>
                  {cart.count}
                </b>
              )}
            </Link>
          </div>
        </div>
      </header>
      <div
        className="group/drawer fixed inset-0 z-39 bg-w drawer-shut data-on:drawer-open motion-reduce:transition-none"
        data-on={open || undefined}
        id={MENU_ID}
        inert={!open}
      >
        <div className="mx-auto grid h-full max-w-bar grid-cols-drawer gap-x-drawer-x gap-y-12 overflow-y-auto px-gut pt-30 pb-12 max-md:grid-cols-one max-md:pt-24">
          <nav className="drawer-stagger" aria-label={shell.categoryLabel}>
            {shell.nav.map((item) => (
              <Link
                key={item.label}
                className="block w-fit py-2.5 font-en text-12.5 leading-snug tracking-16 uppercase transition-text duration-300 hover:text-mute current:text-mute motion-safe:group-data-on/drawer:drawer-in max-md:py-2.25 max-md:text-12"
                to={item.to}
                aria-current={here === item.to ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="grid content-start gap-8 motion-safe:group-data-on/drawer:animate-drawer-side">
            {!minimal && (
              <Form
                className="flex h-12 items-center border-b border-ink"
                action={paths.list()}
                role="search"
                onSubmit={() => setOpen(false)}
              >
                <input
                  className="flex-1 border-0 bg-transparent px-1 font-en text-13 tracking-6 placeholder:tracking-16 placeholder:text-placeholder placeholder:uppercase focus:outline-none"
                  ref={search}
                  type="search"
                  name="q"
                  placeholder={shell.search.placeholder}
                  aria-label={shell.search.label}
                  defaultValue={hydrated ? (params.get("q") ?? "") : ""}
                />
                <button
                  className="grid size-10 place-items-center"
                  type="submit"
                  aria-label={shell.search.submit}
                >
                  <SearchIcon className={glyph} />
                </button>
              </Form>
            )}
            <nav aria-label={shell.menuLabel}>
              {shell.drawerExtra.map((item) => (
                <Link
                  key={item.label}
                  className="block border-b border-line py-3 font-en text-11 tracking-16 text-body-soft uppercase transition-text duration-300 hover:text-ink"
                  to={item.to}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </>
  );
}

function useScrollState() {
  const [state, setState] = useState({ hidden: false, top: true });
  useEffect(() => {
    let last = window.scrollY;
    let frame = 0;
    const read = () => {
      const y = window.scrollY;
      const top = y < OVER_UNTIL_PX;
      if (Math.abs(y - last) < JITTER_PX) {
        setState((s) => (s.top === top ? s : { ...s, top }));
        return;
      }
      setState({ hidden: y > last && y > HIDE_AFTER_PX, top });
      last = y;
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);
  return state;
}

function useBump(count: number) {
  const before = useRef(count);
  const [bump, setBump] = useState(0);
  useEffect(() => {
    if (count > before.current) setBump((n) => n + 1);
    before.current = count;
  }, [count]);
  return bump;
}
