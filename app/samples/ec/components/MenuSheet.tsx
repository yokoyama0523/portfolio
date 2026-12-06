import { SearchIcon } from "lucide-react";
import type { RefObject } from "react";
import { Form, Link, useLocation, useSearchParams } from "react-router";
import { paths } from "../content/paths";
import { shell } from "../content/shell";
import { useHydrated } from "../lib/useHydrated";
import { PlainButton } from "./PlainButton";
import { Input } from "./ui/input";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "./ui/sheet";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  minimal: boolean;
  searchRef: RefObject<HTMLInputElement | null>;
};

export function MenuSheet({ open, onOpenChange, minimal, searchRef }: Props) {
  const location = useLocation();
  const [params] = useSearchParams();
  const hydrated = useHydrated();
  const here = location.pathname;
  const close = () => onOpenChange(false);
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="top"
        showCloseButton={false}
        className="h-dvh gap-0 border-0 bg-w p-0 font-f text-ink shadow-none"
      >
        <SheetTitle className="sr-only">{shell.menuLabel}</SheetTitle>
        <SheetDescription className="sr-only">{shell.categoryLabel}</SheetDescription>
        <div className="mx-auto grid h-full w-full max-w-bar grid-cols-drawer gap-x-drawer-x gap-y-12 overflow-y-auto px-gut pt-30 pb-12 max-md:grid-cols-one max-md:pt-24">
          <nav className="drawer-stagger" aria-label={shell.categoryLabel}>
            {shell.nav.map((item) => (
              <Link
                key={item.label}
                className="block w-fit py-2.5 font-en text-12.5 leading-snug tracking-16 uppercase transition-text duration-300 hover:text-mute current:text-mute motion-safe:drawer-in max-md:py-2.25 max-md:text-12"
                to={item.to}
                aria-current={here === item.to ? "page" : undefined}
                onClick={close}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="grid content-start gap-8 motion-safe:animate-drawer-side">
            {!minimal && (
              <Form
                className="flex h-12 items-center border-b border-ink"
                action={paths.list()}
                role="search"
                onSubmit={close}
              >
                <Input
                  className="h-auto flex-1 rounded-none border-0 bg-transparent px-1 font-en text-13 tracking-6 shadow-none placeholder:tracking-16 placeholder:text-placeholder placeholder:uppercase focus-visible:ring-0 md:text-13"
                  ref={searchRef}
                  type="search"
                  name="q"
                  placeholder={shell.search.placeholder}
                  aria-label={shell.search.label}
                  defaultValue={hydrated ? (params.get("q") ?? "") : ""}
                />
                <PlainButton
                  className="grid size-10 place-items-center"
                  type="submit"
                  aria-label={shell.search.submit}
                >
                  <SearchIcon className="size-4.75" strokeWidth={1.5} />
                </PlainButton>
              </Form>
            )}
            <nav aria-label={shell.menuLabel}>
              {shell.drawerExtra.map((item) => (
                <Link
                  key={item.label}
                  className="block border-b border-line py-3 font-en text-11 tracking-16 text-body-soft uppercase transition-text duration-300 hover:text-ink"
                  to={item.to}
                  onClick={close}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
