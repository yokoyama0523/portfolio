import { home } from "../../content/home";
import { cn } from "../../lib/utils";
import { Head } from "./Head";
import { Section } from "./Section";

const { flow } = home;
const months = Array.from({ length: flow.months }, (_, i) => String(i + 1));
const NAME_COLUMN = 1;
const chart = "grid grid-cols-chart max-md:grid-cols-chart-md";

export function Flow() {
  return (
    <Section id={flow.id}>
      <Head title={flow.title} text={flow.text} />
      <div className="mt-2">
        <div className={`${chart} border-b border-sumi pb-1.5 text-11 text-mute`}>
          <span className="invisible" />
          {months.map((month) => (
            <span key={month} className="max-md:odd:invisible">
              {month}
            </span>
          ))}
        </div>
        {flow.phases.map((phase) => (
          <div key={phase.name} className={`${chart} min-h-12.5 items-center border-b border-line`}>
            <span className="text-13">
              {phase.name}
              <small className="block text-11 leading-snug text-mute">{phase.span}</small>
            </span>
            <span
              className={cn(
                "h-2.5",
                phase.accent ? "bg-wood" : "bg-sumi",
                `col-start-${phase.from + NAME_COLUMN} col-end-${phase.to + NAME_COLUMN}`,
              )}
            />
          </div>
        ))}
      </div>
      <div className="mt-notes grid grid-cols-three gap-col max-md:grid-cols-one">
        {flow.notes.map((note) => (
          <div key={note.title}>
            <b className="mb-1 block font-min text-15 font-bold">{note.title}</b>
            <p className="text-12.5 text-mute">{note.text}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
