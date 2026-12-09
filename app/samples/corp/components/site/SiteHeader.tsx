import { MenuIcon } from "lucide-react";
import { useRef } from "react";
import { Link, useLocation } from "react-router";
import { nav } from "../../content/nav";
import { useScrolledPast } from "../../hooks/useScrolledPast";
import { useTucked } from "../../hooks/useTucked";
import { isWithin } from "../../lib/location";
import { cn } from "../../lib/utils";
import { Logo } from "../Logo";
import { Button } from "../ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "../ui/sheet";

export function SiteHeader() {
  const ref = useRef<HTMLElement>(null);
  const { pathname } = useLocation();
  const past = useScrolledPast(ref, 0);
  const tucked = useTucked(ref);
  const current = (to: string) => (isWithin(pathname, to) ? "page" : undefined);
  return (
    <header
      ref={ref}
      className={cn(
        "fixed inset-x-0 top-0 z-40 flex h-header items-center justify-between gap-8 border-b bg-paper px-gut transition-header duration-500 ease-precise",
        past ? "border-rule" : "border-transparent",
        tucked && "-translate-y-full",
      )}
    >
      <Link to={nav.home.to} aria-label={nav.home.label} className="text-ink">
        <Logo />
      </Link>
      <nav aria-label={nav.label} className="ml-auto max-lg:hidden">
        <ul className="flex gap-9 text-13.5 tracking-8">
          {nav.items.map((item) => (
            <li key={item.to}>
              <Link
                to={item.to}
                aria-current={current(item.to)}
                className="relative py-2 transition-colors duration-300 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-blue after:transition-transform after:duration-500 after:ease-precise hover:text-blue hover:after:scale-x-100 current:after:scale-x-100"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <Link
        to={nav.quote.to}
        className="border border-ink px-5 py-2.5 text-13 tracking-8 transition-colors duration-300 hover:bg-ink hover:text-white max-sm:hidden"
      >
        {nav.quote.short}
      </Link>
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon" aria-label={nav.menu.open} className="lg:hidden">
            <MenuIcon className="size-5" />
          </Button>
        </SheetTrigger>
        <SheetContent
          side="right"
          showCloseButton={false}
          className="w-full gap-0 bg-paper px-gut py-6 sm:max-w-md"
        >
          <div className="flex items-center justify-between">
            <SheetTitle className="text-13 font-normal tracking-8 text-mute">
              {nav.menu.title}
            </SheetTitle>
            <SheetClose asChild>
              <Button variant="ghost" size="sm">
                {nav.menu.close}
              </Button>
            </SheetClose>
          </div>
          <SheetDescription className="sr-only">{nav.menu.description}</SheetDescription>
          <nav aria-label={nav.label} className="mt-10">
            <ul className="grid border-t border-rule">
              {[nav.home, ...nav.items].map((item) => (
                <li key={item.to} className="border-b border-rule">
                  <SheetClose asChild>
                    <Link to={item.to} className="block py-5 font-min text-24 tracking-6">
                      {item.label}
                    </Link>
                  </SheetClose>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-auto grid gap-3 pt-10">
            <MenuAction to={nav.quote.to} tone="solid">
              {nav.quote.label}
            </MenuAction>
            <MenuAction to={nav.visit.to} tone="line">
              {nav.visit.label}
            </MenuAction>
          </div>
        </SheetContent>
      </Sheet>
    </header>
  );
}

const actionTones = {
  solid: "border-ink bg-ink text-white hover:bg-ink-2",
  line: "border-ink hover:bg-ink hover:text-white",
};

type MenuActionProps = { to: string; tone: keyof typeof actionTones; children: string };

function MenuAction({ to, tone, children }: MenuActionProps) {
  return (
    <SheetClose asChild>
      <Link
        to={to}
        className={cn(
          "border px-5 py-4 text-center text-14 tracking-8 transition-colors",
          actionTones[tone],
        )}
      >
        {children}
      </Link>
    </SheetClose>
  );
}
