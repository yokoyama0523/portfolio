import { home } from "../../content/home";

const dot =
  "relative px-9 whitespace-nowrap before:absolute before:top-1/2 before:-left-0.5 before:-mt-dot before:size-0.75 before:rounded-circle before:bg-ship-dot";

const LOOP = 6;
const runs = Array.from({ length: LOOP }, (_, i) => `run-${i}`);

export function Promises() {
  return (
    <div className="group relative overflow-hidden bg-ink text-11 tracking-12 text-ship">
      <ul
        className="flex flex-wrap justify-center gap-8 px-gut py-2.5 motion-safe:absolute motion-safe:size-px motion-safe:overflow-hidden motion-safe:p-0 motion-safe:clip-hidden"
        aria-label={home.promisesLabel}
      >
        {home.promises.map((promise) => (
          <li key={promise}>{promise}</li>
        ))}
      </ul>
      <div
        className="hidden motion-safe:flex motion-safe:w-max motion-safe:animate-marquee motion-safe:py-2.5 motion-safe:group-hover:paused"
        aria-hidden="true"
      >
        {[0, 1].map((half) => (
          <div key={half} className="flex">
            {runs.map((run) =>
              home.promises.map((promise) => (
                <span key={`${run}-${promise}`} className={dot}>
                  {promise}
                </span>
              )),
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
