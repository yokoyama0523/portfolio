import { useState } from "react";
import { Link } from "react-router";
import { Img } from "~/samples/shared/Img";
import { sampleMeta } from "~/samples/shared/meta";
import { image } from "../assets";
import { Breadcrumb } from "../components/Breadcrumb";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";
import { ProductCard } from "../components/ProductCard";
import { cartPage as text } from "../content/cart";
import { paths } from "../content/paths";
import { priceOf, productById, yen } from "../store/pricing";
import { useShop } from "../store/ShopContext";
import { btn, empty, grid, note, sec, secHead, secTitle, title, wrap } from "../ui";

export const meta = () => sampleMeta("ec", text.meta);

const PERCENT = 100;

const row = "flex justify-between";
const line = `${row} py-1.5 text-13`;
const step = "h-full w-8.5 text-16";
const warn = "mt-1.5 text-11.5 text-sale";
const strong = "font-medium text-ink";

export default function EcCart() {
  const { cart, stock, settings, recent } = useShop();
  const [code, setCode] = useState<string | null>(null);
  const [invalid, setInvalid] = useState(false);
  const totals = cart.totals();
  const afterDiscount = totals.sub - totals.discount;
  const rest = Math.max(0, settings.freeShippingFrom - afterDiscount);
  const progress = Math.min(
    PERCENT,
    Math.round((afterDiscount / settings.freeShippingFrom) * PERCENT),
  );

  const applyCoupon = () => {
    const entered = (code ?? cart.coupon).trim().toUpperCase();
    if (!entered || settings.coupons[entered]) {
      cart.setCoupon(entered);
      setInvalid(false);
      return;
    }
    setInvalid(true);
  };

  return (
    <>
      <Header />
      <main className={wrap}>
        <Breadcrumb items={[{ label: text.title }]} />
        <h1 className={title}>{text.title}</h1>
        <div className="mt-3 grid grid-cols-cart items-start gap-lay max-md:grid-cols-one">
          <div>
            {cart.lines.map((line, i) => {
              const product = productById[line.id];
              const variant =
                product.variants.find((v) => v.color === line.color) ?? product.variants[0];
              const left = stock(line.id, line.color, line.size);
              return (
                <div
                  key={`${line.id}|${line.color}|${line.size}`}
                  className="grid grid-cols-cart-line items-start gap-4 border-t border-line py-4.5 last-of-type:border-b max-md:grid-cols-cart-line-md"
                >
                  <Link to={paths.item(product.id, line.color)}>
                    <Img
                      className="aspect-3/4 bg-bg object-cover"
                      image={image(variant.images[0])}
                    />
                  </Link>
                  <div>
                    <Link className="text-13.5 font-medium" to={paths.item(product.id)}>
                      {product.name}
                    </Link>
                    <div className="mt-0.5 mb-2.5 text-12 text-mute">
                      {text.variant(line.color, line.size, yen(priceOf(product)))}
                    </div>
                    <span className="inline-flex h-9 items-center border border-line align-middle">
                      <button
                        className={step}
                        type="button"
                        aria-label={text.decrease}
                        onClick={() =>
                          line.qty <= 1 ? cart.remove(i) : cart.update(i, line.qty - 1)
                        }
                      >
                        −
                      </button>
                      <span className="w-9 text-center text-13">{line.qty}</span>
                      <button
                        className={step}
                        type="button"
                        aria-label={text.increase}
                        onClick={() => cart.update(i, line.qty + 1)}
                      >
                        ＋
                      </button>
                    </span>
                    <button
                      type="button"
                      className="ml-3.5 border-b border-line text-11.5 text-mute"
                      onClick={() => cart.remove(i)}
                    >
                      {text.remove}
                    </button>
                    {left < line.qty ? (
                      <div className={warn}>{text.fixed(left)}</div>
                    ) : left <= text.fewAt ? (
                      <div className={warn}>{text.few(left)}</div>
                    ) : null}
                  </div>
                  <div className="text-right text-14 font-medium whitespace-nowrap max-md:col-start-2 max-md:text-left">
                    {yen(priceOf(product) * line.qty)}
                    <small className="block text-11 font-normal text-mute">
                      {text.taxIncluded}
                    </small>
                  </div>
                </div>
              );
            })}
            {cart.lines.length === 0 && (
              <div className={empty}>
                {text.empty[0]}
                <br />
                <Link className={`${btn("g", "sm")} mt-4`} to={paths.list("new=1")}>
                  {text.emptyLink}
                </Link>
              </div>
            )}
          </div>
          {cart.lines.length > 0 && (
            <aside className="sticky top-21 bg-bg p-5.5 max-md:static">
              <h2 className="mb-3 text-14 font-medium">{text.summaryTitle}</h2>
              <div className={line}>
                <span>{text.subtotal(cart.count)}</span>
                <span>{yen(totals.sub)}</span>
              </div>
              {totals.discount > 0 && (
                <div className={line}>
                  <span>{text.coupon(totals.code)}</span>
                  <span className="text-sale">−{yen(totals.discount)}</span>
                </div>
              )}
              <div className={line}>
                <span>{text.shipping}</span>
                <span>{totals.ship ? yen(totals.ship) : text.free}</span>
              </div>
              <div className={`${row} mt-2 border-t border-ink pt-3 pb-1.5 text-16 font-medium`}>
                <span>{text.total}</span>
                <span>{yen(totals.total)}</span>
              </div>
              <div className="mt-1 text-11.5 text-mute">
                {rest > 0 ? (
                  <>
                    {text.remaining.before}
                    <b className={strong}>{yen(rest)}</b>
                    {text.remaining.after}
                  </>
                ) : (
                  <>
                    <b className={strong}>{text.qualified.strong}</b>
                    {text.qualified.after}
                  </>
                )}
              </div>
              <div className="mt-1.5 mb-3.5 h-1 bg-track">
                <i
                  className="block h-full bg-ink transition-width duration-400"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="mt-3 mb-1 flex gap-1.5">
                <input
                  className="m-0 w-full border border-line bg-w px-2.5 py-2.25 text-13 placeholder:text-placeholder"
                  type="text"
                  placeholder={text.couponPlaceholder}
                  aria-label={text.couponPlaceholder}
                  value={code ?? cart.coupon}
                  onChange={(event) => setCode(event.target.value)}
                />
                <button
                  type="button"
                  className={`${btn("w", "sm")} whitespace-nowrap`}
                  onClick={applyCoupon}
                >
                  {text.apply}
                </button>
              </div>
              <div className="min-h-msg text-11.5">
                {invalid ? (
                  <span className="text-sale">{text.invalid}</span>
                ) : totals.code ? (
                  <span className="text-ok">
                    {text.applied(settings.coupons[totals.code].label)}
                  </span>
                ) : null}
              </div>
              <Link className={`${btn()} w-full`} to={paths.checkout}>
                {text.checkout}
              </Link>
              <p className={`${note} mt-2.5`}>{text.methods}</p>
            </aside>
          )}
        </div>
        {recent.length > 0 && (
          <section className={sec}>
            <div className={secHead}>
              <h2 className={secTitle}>{text.recentTitle}</h2>
            </div>
            <div className={grid}>
              {recent.slice(0, text.recentCount).map((id) => (
                <ProductCard key={id} product={productById[id]} />
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
