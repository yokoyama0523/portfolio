import { type LatheText, lathe } from "../content/lathe";
import { cn } from "../lib/utils";

type Props = {
  current: number;
  meter: (node: HTMLElement | null) => void;
  part: LatheText["parts"][number];
};

export function LatheSteps({ current, meter, part }: Props) {
  const finished = current >= lathe.steps.length;
  const active = finished ? null : lathe.steps[current];
  return (
    <div className="w-rail max-lg:w-rail-sm max-md:w-auto">
      <p className="flex flex-wrap gap-x-3 font-got text-11.5 tracking-4 text-on-dark-3 max-md:hidden">
        <span className="tnum">
          {lathe.drawingPrefix} {part.drawing}
        </span>
        <span>{part.name}</span>
        <span>{part.material}</span>
      </p>
      <ol
        aria-label={lathe.stepsLabel}
        className="mt-3 grid grid-cols-6 gap-1.5 font-got text-12 tracking-4 max-md:mt-0 max-md:text-11"
      >
        {lathe.steps.map((step, index) => (
          <li
            key={step.id}
            aria-current={index === current ? "step" : undefined}
            className={cn(
              index === current ? "text-white" : index < current ? "text-sky" : "text-on-dark-4",
            )}
          >
            <span className="relative block h-0.5 overflow-hidden bg-track">
              {index < current ? <span className="absolute inset-0 bg-sky" /> : null}
              {index === current ? (
                <span ref={meter} className="absolute inset-0 origin-left bg-white" />
              ) : null}
            </span>
            <span className="mt-2 block max-md:mt-1.5">{step.label}</span>
          </li>
        ))}
      </ol>
      <p className="mt-3 min-h-10.5 text-13 leading-relaxed text-on-dark max-md:mt-2 max-md:min-h-10 max-md:text-12">
        {active ? active.caption : <span className="text-sky">{lathe.done}</span>}
      </p>
    </div>
  );
}
