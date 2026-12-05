import { Img } from "~/samples/shared/Img";
import { home } from "../../content/home";
import { SectionHead } from "./SectionHead";
import { inner, photo, sec, wrap } from "./ui";

const { tech } = home;

const mark = "fill-blue stroke-none";
const label = "fill-white stroke-none font-got text-22 tracking-6";

export function Tech() {
  return (
    <section className={sec} id={tech.id}>
      <SectionHead
        label={tech.label}
        title={tech.title}
        text={tech.text}
        textClassName="mt-2 text-12.5"
      />
      <div className={wrap}>
        <div className={inner}>
          <div className="relative aspect-video overflow-hidden bg-ink">
            <Img image={tech.image} alt={tech.alt} className={photo} />
            <svg
              className="absolute inset-0 size-full fill-none stroke-blue stroke-mark"
              viewBox="0 0 1280 720"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <line x1="120" y1="640" x2="620" y2="640" />
              <line x1="120" y1="600" x2="120" y2="660" />
              <line x1="620" y1="600" x2="620" y2="660" />
              <path className={mark} d="M120 640 l12 -4 v8 z" />
              <path className={mark} d="M620 640 l-12 -4 v8 z" />
              <text x="370" y="628" textAnchor="middle" className={label}>
                {tech.marks.length}
              </text>
              <line x1="1140" y1="120" x2="1140" y2="420" />
              <line x1="1100" y1="120" x2="1180" y2="120" />
              <line x1="1100" y1="420" x2="1180" y2="420" />
              <path className={mark} d="M1140 120 l-4 12 h8 z" />
              <path className={mark} d="M1140 420 l-4 -12 h8 z" />
              <text x="1160" y="276" writingMode="tb" textAnchor="middle" className={label}>
                {tech.marks.bore}
              </text>
              <path d="M700 200 l60 -60 h120" />
              <text x="884" y="135" className={label}>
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
        </div>
      </div>
    </section>
  );
}
