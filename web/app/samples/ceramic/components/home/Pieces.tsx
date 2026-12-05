import { Fragment } from "react";
import { Link } from "react-router";
import { cx } from "~/samples/shared/cx";
import { Img } from "~/samples/shared/Img";
import { Reveal } from "~/samples/shared/Reveal";
import { useCart } from "../../cart/CartContext";
import { home } from "../../content/home";
import { FEW_STOCK, items, store } from "../../content/store";
import { kan, latin, photo, reveal, tax } from "../../ui";
import { head, headText, headTitle, sec, textLink } from "./ui";

const { pieces } = home;
const specs = ["maker", "size", "weight"] as const;

export function Pieces() {
  const { add } = useCart();
  return (
    <section className={sec} id={pieces.id}>
      <Reveal className={head}>
        <h2 className={headTitle}>{pieces.title}</h2>
        <p className={headText}>{pieces.text}</p>
      </Reveal>
      <div>
        {pieces.order.map((id, i) => {
          const item = items[id];
          return (
            <Reveal
              key={id}
              as="article"
              className={cx(
                reveal,
                "group relative grid grid-cols-two items-center gap-piece-gap max-md:grid-cols-one max-md:gap-7",
                i === 0 ? "pb-piece" : "border-t border-line py-piece",
              )}
            >
              <Link
                className={cx(
                  "relative block aspect-square overflow-hidden bg-clay",
                  i % 2 === 1 && "order-2 max-md:order-0",
                )}
                to={store.paths.item(id)}
              >
                <Img
                  image={item.image}
                  alt={pieces.alts[id] ?? item.name}
                  className={`${photo} transition-transform duration-1200 ease-soft group-hover:scale-104 motion-reduce:transition-none`}
                />
                {item.stock <= FEW_STOCK && (
                  <span className="absolute top-3.5 left-3.5 bg-ai px-2.5 py-1 text-10 tracking-24 text-ash">
                    {pieces.remaining(item.stock)}
                  </span>
                )}
              </Link>
              <div className="grid grid-cols-info items-start gap-8 max-md:grid-cols-one max-md:gap-3">
                <div className="flex flex-col items-center gap-4 max-md:flex-row max-md:items-baseline max-md:gap-3.5">
                  <div className={`${kan} pb-5.5 text-26 tracking-none`}>{item.no}</div>
                  <h3 className="vertical h-auto font-min text-piece leading-tight font-normal tracking-22 whitespace-nowrap max-md:horizontal max-md:whitespace-normal">
                    {item.name}
                    <small className={`${latin} ml-em pt-sub max-md:mt-1 max-md:ml-0`}>
                      {item.en}
                    </small>
                  </h3>
                </div>
                <div className="pt-1.5">
                  <p className="mb-para">{item.short}</p>
                  <dl className="mt-4.5 grid grid-cols-spec gap-x-3.5 gap-y-0.5 text-11.5 text-sumi-2">
                    {specs.map((key) => (
                      <Fragment key={key}>
                        <dt>{pieces.terms[key]}</dt>
                        <dd className="text-sumi">{item[key]}</dd>
                      </Fragment>
                    ))}
                  </dl>
                  <div className="mt-5.5 flex flex-wrap items-baseline gap-5.5">
                    <div className="font-min text-22 tracking-6">
                      {item.price.toLocaleString("ja-JP")}
                      <small className={`${tax} text-10.5`}>{pieces.taxIncluded}</small>
                    </div>
                    <button
                      type="button"
                      className={`${textLink} cursor-pointer border-sumi px-1.5 pt-px leading-auto`}
                      onClick={() => add(id, 1, home.cart.added(item.name))}
                    >
                      {pieces.add}
                    </button>
                  </div>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
