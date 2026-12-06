import { home } from "../../content/home";
import { Address } from "../Address";
import { Section } from "../Section";
import { SectionHead } from "../SectionHead";
import { SectionTitle } from "../SectionTitle";
import { Sentences } from "../Sentences";

const text = home.access;
const { map } = text;
const label = "fill-ink-2 font-got text-13 font-normal tracking-8";

function AccessMap() {
  return (
    <svg
      className="block h-auto w-full rounded-box"
      viewBox="0 0 560 400"
      role="img"
      aria-label={text.mapLabel}
    >
      <rect className="fill-mist" width="560" height="400" />
      <path
        className="fill-none stroke-paper stroke-18"
        d="M0 250H560M300 0V400M120 250V400M300 120H560"
      />
      <rect className="fill-park" x="330" y="150" width="150" height="80" rx="4" />
      <text className={label} x="405" y="196" textAnchor="middle">
        {map.park}
      </text>
      <path className="fill-none stroke-ink-2 stroke-6" d="M0 330H560" />
      <path className="fill-none stroke-paper stroke-2" strokeDasharray="14 14" d="M0 330H560" />
      <rect className="fill-ink" x="40" y="314" width="150" height="32" rx="3" />
      <text
        className="fill-white font-got text-14 font-medium tracking-10"
        x="115"
        y="335"
        textAnchor="middle"
      >
        {map.station}
      </text>
      <text className={label} x="150" y="300">
        {map.exit}
      </text>
      <rect className="fill-paper stroke-line" x="196" y="196" width="78" height="38" rx="3" />
      <text className={label} x="235" y="220" textAnchor="middle">
        {map.post}
      </text>
      <path
        className="fill-none stroke-sky stroke-3"
        strokeDasharray="2 8"
        strokeLinecap="round"
        d="M140 314V262H300V112"
      />
      <circle className="fill-ink stroke-paper stroke-4" cx="300" cy="94" r="14" />
      <text className="fill-ink font-min text-16 font-semibold tracking-14" x="322" y="99">
        {map.clinic}
      </text>
      <text className={label} x="420" y="350">
        {map.line}
      </text>
    </svg>
  );
}

export function Access() {
  return (
    <Section id={text.id} aria-labelledby="access-title">
      <SectionHead>
        <SectionTitle id="access-title">{text.title}</SectionTitle>
      </SectionHead>
      <div className="grid grid-cols-2 items-start gap-14 max-md:grid-cols-1 max-md:gap-8">
        <AccessMap />
        <dl>
          {text.rows.map((row) => (
            <div
              key={row.term}
              className="grid grid-cols-access-row items-center gap-4 border-b border-line py-4 text-14 leading-body first:border-t"
            >
              <dt className="text-ink-2">{row.term}</dt>
              <dd>{row.address ? <Address withZip /> : <Sentences text={row.value} />}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
