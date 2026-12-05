import { useEffect } from "react";
import { Link } from "react-router";
import { cx } from "~/samples/shared/cx";
import { Img } from "~/samples/shared/Img";
import { Toast } from "~/samples/shared/Toast";
import { useCart } from "../cart/CartContext";
import { home } from "../content/home";
import { store, yen } from "../content/store";
import { photo, plainButton } from "../ui";

const text = home.cart;

const row = "flex justify-between text-12.5";
const qtyButton = `${plainButton} size-7 disabled:opacity-30`;

export function CartDrawer() {
  const { lines, totals, change, open, setOpen, toast } = useCart();

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setOpen]);

  return (
    <>
      <button
        type="button"
        className={cx(
          "fixed inset-0 z-40 cursor-default bg-scrim transition-opacity duration-400 motion-reduce:transition-none",
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0",
        )}
        tabIndex={-1}
        aria-label={text.close}
        onClick={() => setOpen(false)}
      />
      <aside
        className={cx(
          "fixed inset-y-0 right-0 z-41 flex w-drawer flex-col bg-paper px-7 pt-7.5 pb-6 font-got text-13 leading-body tracking-6 text-sumi transition-transform duration-450 ease-soft motion-reduce:transition-none",
          open ? "translate-none" : "translate-x-full",
        )}
        aria-label={text.label}
        inert={!open}
      >
        <h2 className="font-min text-22 font-normal tracking-30">{text.title}</h2>
        <button
          type="button"
          className={`${plainButton} absolute top-7.5 right-5.5 text-11 tracking-20`}
          onClick={() => setOpen(false)}
        >
          {text.close}
        </button>
        <div className="my-4 flex-1 overflow-auto border-t border-line">
          {lines.length === 0 && <div className="py-10 text-center text-sumi-2">{text.empty}</div>}
          {lines.map((line) => (
            <div key={line.id} className="grid grid-cols-cart gap-3.5 border-b border-line py-3.5">
              <Link
                to={store.paths.item(line.id)}
                className="block aspect-square overflow-hidden"
                onClick={() => setOpen(false)}
              >
                <Img image={line.image} className={photo} />
              </Link>
              <div>
                <b className="block font-min text-15 leading-snug font-normal tracking-14">
                  {line.name}
                </b>
                <small className="block text-11 text-sumi-2">{line.maker}</small>
                <div className="mt-1.5 inline-flex items-center border border-line-strong">
                  <button
                    type="button"
                    className={qtyButton}
                    aria-label={text.decrease}
                    onClick={() => change(line.id, -1)}
                  >
                    −
                  </button>
                  <span className="min-w-5.5 text-center text-12">{line.count}</span>
                  <button
                    type="button"
                    className={qtyButton}
                    aria-label={text.increase}
                    disabled={line.count >= line.stock}
                    onClick={() => change(line.id, 1)}
                  >
                    ＋
                  </button>
                </div>
              </div>
              <div className="font-min text-16 whitespace-nowrap">
                {yen(line.price * line.count)}
              </div>
            </div>
          ))}
        </div>
        <div>
          {lines.length > 0 && (
            <>
              <div className={`${row} py-1`}>
                <span>{text.subtotal}</span>
                <span>{yen(totals.subtotal)}</span>
              </div>
              <div className={`${row} py-1`}>
                <span>{text.shipping}</span>
                <span>{totals.shipping ? yen(totals.shipping) : text.free}</span>
              </div>
              <div className="mt-1.5 flex justify-between border-t border-sumi pt-2.5 pb-1 font-min text-18">
                <span>{text.total}</span>
                <span>{yen(totals.total)}</span>
              </div>
            </>
          )}
        </div>
        <p className="mt-2 mb-3.5 text-11 text-sumi-2">{text.note}</p>
        <Link
          className={cx(
            "block bg-sumi p-3.75 text-center text-11.5 tracking-24 text-paper",
            !lines.length && "pointer-events-none opacity-30",
          )}
          to={store.paths.checkout}
          onClick={() => setOpen(false)}
        >
          {text.checkout}
        </Link>
      </aside>
      <Toast
        message={toast.message}
        stamp={toast.stamp}
        className="pointer-events-none fixed bottom-7 left-1/2 z-42 -translate-x-1/2 translate-y-5 bg-sumi px-4.5 py-2.5 text-12 tracking-10 text-paper opacity-0 transition-all duration-400 data-on:translate-y-0 data-on:opacity-100 motion-reduce:transition-none"
      />
    </>
  );
}
