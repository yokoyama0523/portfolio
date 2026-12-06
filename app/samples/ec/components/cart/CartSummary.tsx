import type { ReactNode } from "react";
import { Link } from "react-router";
import { cartPage as text } from "../../content/cart";
import { paths } from "../../content/paths";
import { yen } from "../../store/pricing";
import { useShop } from "../../store/ShopContext";
import type { Address } from "../../store/types";
import { Note } from "../Note";
import { ShopButton } from "../ShopButton";

function Row({ children }: { children: ReactNode }) {
  return <div className="flex justify-between py-1.5 text-13">{children}</div>;
}

export function CartSummary({ home }: { home: Address | null }) {
  const { cart, settings } = useShop();
  const totals = cart.totals({ dest: home });
  const rest = Math.max(0, settings.freeFrom - totals.sub);
  const freeHere = !totals.quote?.zone || (totals.quote.zone.free && !totals.quote.island);
  return (
    <aside className="sticky top-21 bg-bg p-5.5 max-md:static">
      <h2 className="mb-4 font-en text-12 font-normal tracking-20 uppercase">
        {text.summaryTitle}
      </h2>
      <Row>
        <span>{text.subtotal(cart.count)}</span>
        <span>{yen(totals.sub)}</span>
      </Row>
      <Row>
        <span>
          {text.shipping}
          {home && totals.quote && (
            <small className="ml-1.5 text-11.5 text-mute">{text.shipTo(home.pref)}</small>
          )}
        </span>
        <span>{totals.quote ? (totals.ship ? yen(totals.ship) : text.free) : text.shipLater}</span>
      </Row>
      <div className="mt-2 flex justify-between border-t border-ink pt-3 pb-1.5 text-16 font-medium">
        <span>{text.total}</span>
        <span>{yen(totals.total)}</span>
      </div>
      <p className="mt-1 mb-6 text-11.5 leading-cozy text-mute">
        {rest > 0 && freeHere
          ? text.remaining(yen(rest))
          : text.services(yen(settings.freeFrom), settings.giftFee)}
      </p>
      <ShopButton asChild block>
        <Link to={paths.checkout}>{text.checkout}</Link>
      </ShopButton>
      <Note className="mt-2.5">
        {totals.overLimit ? text.cardOnly(yen(settings.payLimit)) : text.methods}
      </Note>
    </aside>
  );
}
