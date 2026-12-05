import { Img } from "~/samples/shared/Img";
import { Lines } from "~/samples/shared/Lines";
import { home } from "../../content/home";
import { Sentences } from "../Sentences";
import { prose, secTitle } from "../ui";

const { concept, family } = home;
const photo = "w-full rounded-box aspect-3/2 object-cover";

export function Concept() {
  return (
    <>
      <section
        className="mx-auto grid max-w-content grid-cols-concept items-start gap-x-16 gap-y-0 px-gutter pt-37.5 max-lg:grid-cols-concept-lg max-lg:gap-12 max-md:grid-cols-1 max-md:gap-8 max-md:pt-26"
        id={concept.id}
        aria-labelledby="concept-title"
      >
        <h2
          id="concept-title"
          className="vertical col-start-3 row-start-1 font-min text-31 font-semibold leading-title tracking-22 max-lg:col-start-2 max-md:horizontal max-md:col-start-1 max-md:row-start-1 max-md:text-24 max-md:leading-cozy max-md:tracking-14"
        >
          <Lines lines={concept.title} />
        </h2>
        <div className="col-start-2 row-start-1 pt-2 max-lg:col-start-1 max-md:row-start-2">
          <p className={prose}>
            <Lines lines={concept.text} />
          </p>
          <dl className="mt-10 border-b border-line">
            {concept.points.map((point) => (
              <div
                key={point.title}
                className="grid grid-cols-points items-center gap-4 border-t border-line py-4.5 max-md:grid-cols-1 max-md:gap-1"
              >
                <dt className="font-min text-16 font-semibold leading-cozy tracking-10">
                  {point.title}
                </dt>
                <dd className="text-14 leading-note text-ink-2">
                  <Sentences text={point.text} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <figure className="col-start-1 row-start-1 mt-24 max-lg:col-span-2 max-lg:row-start-2 max-lg:mt-0 max-lg:max-w-photo max-md:col-span-1 max-md:row-start-3">
          <Img className={photo} image={concept.image} alt={concept.alt} />
        </figure>
      </section>
      <section
        className="mx-auto grid max-w-content grid-cols-family items-center gap-16 px-gutter pt-35 max-md:grid-cols-1 max-md:gap-8 max-md:pt-24"
        id={family.id}
        aria-labelledby="family-title"
      >
        <figure className="col-start-2 row-start-1 max-md:col-start-1 max-md:row-start-2">
          <Img className={photo} image={family.image} alt={family.alt} />
        </figure>
        <div className="col-start-1 row-start-1">
          <h2 id="family-title" className={secTitle}>
            <Lines lines={family.title} />
          </h2>
          <p className={prose}>
            <Lines lines={family.text} />
          </p>
        </div>
      </section>
    </>
  );
}
