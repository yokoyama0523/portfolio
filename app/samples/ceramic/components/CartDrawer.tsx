import { Link } from "react-router";
import { useCart } from "../cart/CartContext";
import { home } from "../content/home";
import { store, yen } from "../content/store";
import { cn } from "../lib/utils";
import { CountStepper } from "./CountStepper";
import { Img } from "./Img";
import { Button } from "./ui/button";
import { Sheet, SheetClose, SheetContent, SheetTitle } from "./ui/sheet";

const text = home.cart;

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between py-1 text-12.5">
      <span>{label}</span>
      <span>{value}</span>
    </div>
  );
}

export function CartDrawer() {
  const { lines, totals, change, open, setOpen } = useCart();
  const close = () => setOpen(false);
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent
        side="right"
        showCloseButton={false}
        aria-describedby={undefined}
        className="w-drawer gap-0 border-0 bg-paper px-7 pt-7.5 pb-6 font-got text-13 leading-body font-light tracking-6 text-sumi shadow-none sm:max-w-none"
      >
        <SheetTitle className="font-min text-22 leading-body font-normal tracking-30 text-sumi">
          {text.title}
        </SheetTitle>
        <SheetClose asChild>
          <Button
            type="button"
            variant="ghost"
            className="absolute top-7.5 right-5.5 h-auto rounded-none px-1.5 py-px text-11 font-light tracking-20 text-sumi hover:bg-transparent hover:text-sumi"
          >
            {text.close}
          </Button>
        </SheetClose>
        <div className="my-4 flex-1 overflow-auto border-t border-line">
          {lines.length === 0 && <p className="py-10 text-center text-sumi-2">{text.empty}</p>}
          {lines.map((line) => (
            <div key={line.id} className="grid grid-cols-cart gap-3.5 border-b border-line py-3.5">
              <Link
                to={store.paths.item(line.id)}
                className="block aspect-square overflow-hidden"
                onClick={close}
              >
                <Img image={line.image} className="size-full object-cover" />
              </Link>
              <div>
                <b className="block font-min text-15 leading-snug font-normal tracking-14">
                  {line.name}
                </b>
                <small className="block text-11 text-sumi-2">{line.maker}</small>
                <CountStepper
                  count={line.count}
                  scale="drawer"
                  labels={text}
                  canIncrease={line.count < line.stock}
                  onChange={(delta) => change(line.id, delta)}
                />
              </div>
              <div className="font-min text-16 whitespace-nowrap">
                {yen(line.price * line.count)}
              </div>
            </div>
          ))}
        </div>
        {lines.length > 0 && (
          <div>
            <Row label={text.subtotal} value={yen(totals.subtotal)} />
            <Row label={text.shipping} value={totals.shipping ? yen(totals.shipping) : text.free} />
            <div className="mt-1.5 flex justify-between border-t border-sumi pt-2.5 pb-1 font-min text-18">
              <span>{text.total}</span>
              <span>{yen(totals.total)}</span>
            </div>
          </div>
        )}
        <p className="mt-2 mb-3.5 text-11 text-sumi-2">{text.note}</p>
        <Link
          className={cn(
            "block bg-sumi p-3.75 text-center text-11.5 tracking-24 text-paper",
            !lines.length && "pointer-events-none opacity-30",
          )}
          to={store.paths.checkout}
          aria-disabled={!lines.length || undefined}
          onClick={close}
        >
          {text.checkout}
        </Link>
      </SheetContent>
    </Sheet>
  );
}
