import { cx } from "~/samples/shared/cx";
import { home } from "../../content/home";
import { Head } from "./Head";
import { section } from "./ui";

const { perf } = home;

export function Perf() {
  return (
    <section className={`${section} bg-forest text-paper`} id={perf.id}>
      <Head title={perf.title} text={perf.text} dark />
      <div className="grid grid-cols-four max-lg:grid-cols-two max-md:grid-cols-one">
        {perf.items.map((item, i) => (
          <div
            key={item.label}
            className={cx(
              "border-t border-paper-line py-7 pr-7",
              i > 0 && "border-l pl-7 max-md:border-l-0 max-md:pl-0",
              i === 2 && "max-lg:border-l-0 max-lg:pl-0",
            )}
          >
            <b className="block font-min text-perf leading-none font-medium tracking-2">
              {item.value}
              {item.unit && <small className="ml-unit text-unit">{item.unit}</small>}
            </b>
            <div className="mt-2.5 mb-2 text-12 text-paper-mute">{item.label}</div>
            <p className="text-12.5 text-paper-soft">{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
