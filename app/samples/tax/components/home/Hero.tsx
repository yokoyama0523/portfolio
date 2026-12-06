import { home } from "../../content/home";
import { cn } from "../../lib/utils";
import { Highlighted } from "../Highlighted";

const { hero, sheet } = home;

const trends: Record<string, string> = { up: "text-up", dn: "text-err" };

export function Hero() {
  return (
    <section
      className="grid min-h-hero-h grid-cols-hero items-center gap-hero-gap px-gut pt-hero-t pb-hero-b max-lg:min-h-0 max-lg:grid-cols-one max-sm:pt-10"
      aria-label={hero.label}
    >
      <div>
        <h1 className="text-hero leading-hero font-black tracking-n25 max-sm:text-hero-sm">
          {hero.title.map((line, i) => (
            <span
              key={line}
              className={cn(
                "block whitespace-nowrap max-sm:whitespace-normal motion-reduce:animate-none",
                i === 1 ? "animate-up-late" : "animate-up",
              )}
            >
              {line}
            </span>
          ))}
        </h1>
        <div className="mt-lead max-w-copy text-14 leading-prose">
          <p>{hero.lead}</p>
          <div className="mt-2 flex gap-10 max-sm:gap-6">
            {hero.facts.map((fact) => (
              <div key={fact.label} className="mt-7 text-12 text-mute">
                <b className="num block text-40 leading-num font-light tracking-n2 text-ink max-sm:text-30">
                  {fact.value}
                  <small className="ml-unit text-13 font-normal tracking-none">{fact.unit}</small>
                </b>
                {fact.label}
              </div>
            ))}
          </div>
        </div>
      </div>
      <figure
        className="w-full animate-sheet justify-self-end border-t-3 border-blue bg-white px-7.5 pt-7 pb-6 shadow-sheet motion-reduce:animate-none max-lg:justify-self-start max-sm:px-4.5 max-sm:py-5"
        aria-label={sheet.label}
      >
        <div className="mb-5.5 flex items-baseline justify-between text-11 text-mute">
          <b className="text-13 font-bold text-ink">{sheet.title}</b>
          <span>{sheet.client}</span>
        </div>
        <dl className="grid grid-cols-three gap-5 max-sm:grid-cols-one max-sm:gap-3.5">
          {sheet.rows.map((row) => (
            <div key={row.term}>
              <dt className="text-11 text-mute">{row.term}</dt>
              <dd className="num mt-0.5 text-sheet leading-figure font-light tracking-n2">
                {row.value}
                <small
                  className={cn(
                    "mt-1.5 block text-11 tracking-none",
                    row.trend ? trends[row.trend] : "text-mute",
                  )}
                >
                  {row.note}
                </small>
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-5.5 border-t border-line pt-4 text-12.5 leading-say">
          <span className="mb-0.5 block text-11 font-bold text-blue">{sheet.sayLabel}</span>
          <Highlighted parts={sheet.say} mark />
        </p>
        <div className="mt-4 flex justify-between text-10.5 text-mute">
          {sheet.foot.map((text) => (
            <span key={text}>{text}</span>
          ))}
        </div>
      </figure>
    </section>
  );
}
