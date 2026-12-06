import { Link } from "react-router";
import { useCart } from "../../cart/CartContext";
import { home } from "../../content/home";
import { store, yen } from "../../content/store";
import { cn } from "../../lib/utils";
import { CountStepper } from "../CountStepper";
import { Button } from "../ui/button";
import { Sheet, SheetClose, SheetContent, SheetTitle } from "../ui/sheet";

const text = home.drawer;

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between py-1">
      <span>{label}</span>
      <span>{value}</span>
    </div>
  );
}

type Props = { open: boolean; onOpenChange: (open: boolean) => void };

export function Drawer({ open, onOpenChange }: Props) {
  const { lines, totals, change } = useCart();
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        showCloseButton={false}
        aria-describedby={undefined}
        className="w-drawer gap-0 border-0 bg-white px-7 pt-7 pb-6 font-jp text-13 leading-loose tracking-3 text-fg shadow-none sm:max-w-none"
      >
        <SheetTitle className="mb-1.5 font-en text-28 leading-loose font-medium tracking-n2 text-fg">
          {text.title}
        </SheetTitle>
        <SheetClose asChild>
          <Button
            type="button"
            variant="ghost"
            className="absolute top-6 right-5 h-auto rounded-none px-1.5 py-px text-12 font-normal text-fg hover:bg-transparent hover:text-fg"
          >
            {text.close}
          </Button>
        </SheetClose>
        <div className="my-3.5 flex-1 overflow-auto border-t border-line">
          {lines.length === 0 && (
            <p className="py-10 text-center text-13 text-fg-2">{text.empty}</p>
          )}
          {lines.map((line) => (
            <div
              key={line.id}
              className="grid grid-cols-line gap-x-3.5 gap-y-2 border-b border-line py-3.5 text-13"
            >
              <div>
                <b className="block font-en text-17 leading-cozy font-medium">{line.name}</b>
                <small className="text-11.5 text-fg-2">
                  {line.jp}　{store.bagSize}
                </small>
              </div>
              <div className="text-right font-en text-17">{yen(line.price * line.count)}</div>
              <div>
                <CountStepper
                  count={line.count}
                  size="drawer"
                  labels={text}
                  onChange={(delta) => change(line.id, delta)}
                />
              </div>
            </div>
          ))}
        </div>
        {lines.length > 0 && (
          <div className="text-12.5">
            <Row label={text.subtotal} value={yen(totals.subtotal)} />
            <Row label={text.shipping} value={totals.shipping ? yen(totals.shipping) : text.free} />
            <div className="mt-1.5 flex justify-between border-t border-fg pt-2.5 pb-1 font-en text-20">
              <span>{text.total}</span>
              <span>{yen(totals.total)}</span>
            </div>
          </div>
        )}
        <p className="mt-1.5 mb-3.5 text-11.5 text-fg-2">{text.note}</p>
        <Link
          className={cn(
            "block rounded-pill bg-fg p-3.75 text-center text-12.5 font-bold text-white",
            !lines.length && "pointer-events-none opacity-30",
          )}
          aria-disabled={!lines.length || undefined}
          to={store.paths.checkout}
        >
          {text.checkout}
        </Link>
      </SheetContent>
    </Sheet>
  );
}
