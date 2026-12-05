import { cx } from "~/samples/shared/cx";
import { home } from "../../content/home";
import { h2, sec } from "./ui";

const { flow } = home;

export function Flow() {
  return (
    <section className={sec} id={flow.id}>
      <h2 className={h2}>{flow.title}</h2>
      <div className="mt-10 grid grid-cols-four gap-6 max-lg:grid-cols-two max-sm:grid-cols-one max-sm:gap-7">
        {flow.steps.map((step, i) => (
          <div
            key={step.title}
            className={cx("border-t-2 pt-4", i === 0 ? "border-blue" : "border-ink")}
          >
            <div
              className={cx(
                "mb-3.5 text-40 leading-none font-light tracking-n3",
                i === 0 && "text-blue",
              )}
            >
              {i + 1}
            </div>
            <h3 className="mb-1.5 text-15 font-bold">{step.title}</h3>
            <p className="text-12.5 text-mute">{step.text}</p>
            <span className="mt-2.5 inline-block bg-gray px-2.5 py-0.5 text-11 text-ink">
              {step.when}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
