import { Img } from "~/samples/shared/Img";
import { Lines } from "~/samples/shared/Lines";
import { home } from "../../content/home";
import { Sentences } from "../Sentences";
import { prose, secHead, secTitle, section } from "../ui";

const text = home.first;
const stepTitle = "font-min text-18 font-semibold leading-relaxed tracking-12";

export function First() {
  return (
    <section className={section} id={text.id} aria-labelledby="first-title">
      <div className={secHead}>
        <h2 id="first-title" className={secTitle}>
          {text.title}
        </h2>
        <p className={prose}>
          <Lines lines={text.lead} />
        </p>
      </div>
      <ol className="grid grid-cols-4 gap-x-8 gap-y-0 max-lg:grid-cols-2 max-lg:gap-y-10 max-xs:grid-cols-1">
        {text.steps.map((step, i) => (
          <li key={step.title} className="border-t border-ink pt-5.5">
            <span
              className="mb-3.5 block font-min text-36 font-medium leading-none text-sky"
              aria-hidden="true"
            >
              {i + 1}
            </span>
            <h3 className={`${stepTitle} mb-2`}>{step.title}</h3>
            <p className="text-14 leading-body text-ink-2">
              <Sentences text={step.text} />
            </p>
          </li>
        ))}
      </ol>
      <div className="mt-16 grid grid-cols-bring items-center overflow-hidden rounded-box bg-mist max-md:grid-cols-1">
        <figure>
          <Img className="size-full aspect-3/2 object-cover" image={text.image} alt={text.alt} />
        </figure>
        <div className="px-14 py-10 max-md:px-6 max-md:pt-8 max-md:pb-9">
          <h3 className={`${stepTitle} mb-3.5`}>{text.bringTitle}</h3>
          <ul>
            {text.bring.map((item) => (
              <li
                key={item}
                className="relative pl-dash-pad text-14 leading-prose before:absolute before:top-dash-top before:left-0 before:h-px before:w-dash before:bg-ink"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
