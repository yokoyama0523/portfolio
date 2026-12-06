import { image } from "../assets";
import { Img } from "../components/Img";
import { checkoutPage as text } from "../content/checkout";
import { priceOf, productById, yen } from "../store/pricing";
import { useShop } from "../store/ShopContext";
import { CouponForm } from "./CouponForm";
import { type Checkout, STEP } from "./useCheckout";

const row = "flex justify-between py-1.25 text-12.5";

export function Summary({ form }: { form: Checkout }) {
  const { cart } = useShop();
  const t = form.totals;
  return (
    <aside className="sticky top-21 bg-bg p-5.5 max-md:static max-md:-order-1">
      <h2 className="mb-2.5 text-14 font-medium">{text.summary.title(cart.count)}</h2>
      {cart.lines.map((line) => {
        const product = productById[line.id];
        const variant = product.variants.find((v) => v.color === line.color) ?? product.variants[0];
        return (
          <div
            key={`${line.id}|${line.color}|${line.size}`}
            className="grid grid-cols-summary-line gap-2.5 border-b border-line py-2 text-12"
          >
            <Img className="aspect-3/4 object-cover" image={image(variant.images[0])} />
            <div className="font-en tracking-4">
              {product.name}
              <small className="block text-smaller text-mute">
                {line.color} / {line.size} / ×{line.qty}
              </small>
            </div>
            <div>{yen(priceOf(product) * line.qty)}</div>
          </div>
        );
      })}
      {form.step < STEP.done && <CouponForm form={form} />}
      <div className={`${row} mt-2`}>
        <span>{text.summary.subtotal}</span>
        <span>{yen(t.sub)}</span>
      </div>
      {t.discount > 0 && form.coupon && (
        <div className={`${row} text-sale`}>
          <span>{text.summary.discount(form.coupon.code)}</span>
          <span>−{yen(t.discount)}</span>
        </div>
      )}
      <div className={row}>
        <span>
          {text.summary.shipping}
          {t.quote?.zone && (
            <small className="ml-1.5 text-11 text-mute">
              {text.summary.shipTo(t.quote.zone.name, t.quote.island)}
            </small>
          )}
        </span>
        <span>{t.quote ? (t.ship ? yen(t.ship) : text.summary.free) : text.summary.shipLater}</span>
      </div>
      {t.cod > 0 && (
        <div className={row}>
          <span>{text.summary.cod}</span>
          <span>{yen(t.cod)}</span>
        </div>
      )}
      {t.gift > 0 && (
        <div className={row}>
          <span>{text.summary.gift}</span>
          <span>{yen(t.gift)}</span>
        </div>
      )}
      <div className="mt-2 flex justify-between border-t border-ink pt-2.5 pb-1.25 text-16 font-medium">
        <span>{text.summary.total}</span>
        <span>{yen(t.total)}</span>
      </div>
    </aside>
  );
}
