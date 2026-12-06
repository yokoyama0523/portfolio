import { delayStep, letters } from "../lib/motion";

const RISE_STEP_MS = 40;

export function RiseText({ text, delay = 0 }: { text: string; delay?: number }) {
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="inline-block overflow-hidden pb-descender -mb-descender">
        {letters(text, true).map((l, i) => (
          <span
            key={l.id}
            className={`inline-block animate-rise motion-reduce:animate-none animate-delay-${delayStep(delay + i * RISE_STEP_MS)}`}
          >
            {l.ch}
          </span>
        ))}
      </span>
    </>
  );
}
