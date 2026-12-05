import { useEffect } from "react";
import { Link } from "react-router";
import { cx } from "~/samples/shared/cx";
import { useCart } from "../../cart/CartContext";
import { home } from "../../content/home";
import { store, yen } from "../../content/store";
import { plainButton } from "./ui";

const text = home.drawer;

const row = "flex justify-between";

export function Drawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { lines, totals, change } = useCart();

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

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
        onClick={onClose}
      />
      <aside
        className={cx(
          "fixed inset-y-0 right-0 z-41 flex w-drawer flex-col bg-white px-7 pt-7 pb-6 text-fg transition-transform duration-450 ease-drawer motion-reduce:transition-none",
          open ? "translate-none" : "translate-x-full",
        )}
        aria-label={text.label}
        inert={!open}
      >
        <h2 className="mb-1.5 font-en text-28 font-medium tracking-n2">{text.title}</h2>
        <button
          type="button"
          className={`${plainButton} absolute top-6 right-5 text-12`}
          onClick={onClose}
        >
          {text.close}
        </button>
        <div className="my-3.5 flex-1 overflow-auto border-t border-line">
          {lines.length === 0 && (
            <div className="py-10 text-center text-13 text-fg-2">{text.empty}</div>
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
              <div className="inline-flex items-center rounded-pill border border-line">
                <button
                  type="button"
                  className={`${plainButton} size-7.5`}
                  aria-label={text.decrease}
                  onClick={() => change(line.id, -1)}
                >
                  −
                </button>
                <span className="min-w-6 text-center">{line.count}</span>
                <button
                  type="button"
                  className={`${plainButton} size-7.5`}
                  aria-label={text.increase}
                  onClick={() => change(line.id, 1)}
                >
                  ＋
                </button>
              </div>
              <div />
            </div>
          ))}
        </div>
        <div className="text-12.5">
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
              <div className={`${row} mt-1.5 border-t border-fg pt-2.5 pb-1 font-en text-20`}>
                <span>{text.total}</span>
                <span>{yen(totals.total)}</span>
              </div>
            </>
          )}
        </div>
        <p className="mt-1.5 mb-3.5 text-11.5 text-fg-2">{text.note}</p>
        <Link
          className={cx(
            "block rounded-pill bg-fg p-3.75 text-center text-12.5 font-bold text-white",
            !lines.length && "pointer-events-none opacity-30",
          )}
          to={store.paths.checkout}
        >
          {text.checkout}
        </Link>
      </aside>
    </>
  );
}
