import { home } from "../../content/home";
import { Img } from "../Img";
import { Section } from "./Section";
import { SectionBody } from "./SectionBody";
import { SectionHead } from "./SectionHead";

const { tech } = home;

const mark = "fill-blue stroke-none";
const label = "fill-white stroke-none font-got text-22 tracking-6";

export function Tech() {
  return (
    <Section id={tech.id}>
      <SectionHead label={tech.label} title={tech.title} text={tech.text} textSize="small" />
      <SectionBody>
        <div className="relative aspect-video overflow-hidden bg-ink">
          <Img image={tech.image} alt={tech.alt} className="size-full object-cover" />
          <svg
            className="absolute inset-0 size-full fill-none stroke-blue stroke-mark"
            viewBox="0 0 1280 720"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <line x1="210" y1="610" x2="627" y2="610" />
            <line x1="210" y1="545" x2="210" y2="628" />
            <line x1="627" y1="575" x2="627" y2="628" />
            <path className={mark} d="M210 610 l12 -4 v8 z" />
            <path className={mark} d="M627 610 l-12 -4 v8 z" />
            <text x="418" y="596" textAnchor="middle" className={label}>
              {tech.marks.length}
            </text>
            <line x1="700" y1="276" x2="700" y2="562" />
            <line x1="640" y1="276" x2="716" y2="276" />
            <line x1="640" y1="562" x2="716" y2="562" />
            <path className={mark} d="M700 276 l-4 12 h8 z" />
            <path className={mark} d="M700 562 l-4 -12 h8 z" />
            <text x="722" y="419" writingMode="tb" textAnchor="middle" className={label}>
              {tech.marks.bore}
            </text>
            <path d="M330 300 l60 -80 h120" />
            <text x="516" y="226" className={label}>
              {tech.marks.surface}
            </text>
          </svg>
        </div>
        <div className="mt-10 grid grid-cols-three gap-cols max-md:grid-cols-one">
          {tech.specs.map((spec) => (
            <div key={spec.label}>
              <h3 className="font-got text-12.5 font-medium text-mute">
                <b className="mb-1.5 block font-min text-value leading-snug font-bold tracking-2 text-ink">
                  {spec.value}
                  {spec.unit && <small className="ml-1.5 text-12 tracking-10">{spec.unit}</small>}
                </b>
                {spec.label}
              </h3>
              <p className="mt-2 text-12.5 text-mute">{spec.text}</p>
            </div>
          ))}
        </div>
      </SectionBody>
    </Section>
  );
}
