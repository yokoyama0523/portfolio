import { Link } from "react-router";
import { image } from "../assets";
import { Breadcrumb } from "../components/Breadcrumb";
import { Header } from "../components/Header";
import { Img } from "../components/Img";
import { ProductCard } from "../components/ProductCard";
import { cartPage as text } from "../content/cart";
import { paths } from "../content/paths";
import { pageMeta } from "../lib/meta";
import { priceOf, productById, yen } from "../store/pricing";
import { useShop } from "../store/ShopContext";
import { btn, empty, grid, note, sec, secHead, secTitle, title, wrap } from "../ui";

export const meta = () => pageMeta(text.meta);

const row = "flex justify-between";
const line = `${row} py-1.5 text-13`;
const step = "h-full w-8.5 text-16";
const warn = "mt-1.5 text-11.5 text-sale";

export default function EcCart() {
  const { cart, stock, settings, recent, auth } = useShop();
  const addresses = auth.user?.addresses ?? [];
  const home = addresses.find((address) => address.main) ?? addresses[0] ?? null;
  const totals = cart.totals({ dest: home });
  const rest = Math.max(0, settings.freeFrom - totals.sub);
  const freeHere = !totals.quote?.zone || (totals.quote.zone.free && !totals.quote.island);

  return (
    <>
      <Header />
      <main className={`${wrap} pb-foot`}>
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
                    <Link
                      className="font-en text-12 tracking-12 uppercase"
                      to={paths.item(product.id)}
                    >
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
              <h2 className="mb-4 font-en text-12 font-normal tracking-20 uppercase">
                {text.summaryTitle}
              </h2>
              <div className={line}>
                <span>{text.subtotal(cart.count)}</span>
                <span>{yen(totals.sub)}</span>
              </div>
              <div className={line}>
                <span>
                  {text.shipping}
                  {home && totals.quote && (
                    <small className="ml-1.5 text-11.5 text-mute">{text.shipTo(home.pref)}</small>
                  )}
                </span>
                <span>
                  {totals.quote ? (totals.ship ? yen(totals.ship) : text.free) : text.shipLater}
                </span>
              </div>
              <div className={`${row} mt-2 border-t border-ink pt-3 pb-1.5 text-16 font-medium`}>
                <span>{text.total}</span>
                <span>{yen(totals.total)}</span>
              </div>
              <p className="mt-1 mb-6 text-11.5 leading-cozy text-mute">
                {rest > 0 && freeHere
                  ? text.remaining(yen(rest))
                  : text.services(yen(settings.freeFrom), settings.giftFee)}
              </p>
              <Link className={`${btn()} w-full`} to={paths.checkout}>
                {text.checkout}
              </Link>
              <p className={`${note} mt-2.5`}>
                {totals.overLimit ? text.cardOnly(yen(settings.payLimit)) : text.methods}
              </p>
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
    </>
  );
}
