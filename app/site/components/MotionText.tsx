const RISE_STEP_MS = 40;
const DELAY_STEP_MS = 10;
const DELAY_MAX_MS = 1500;

const HARD_SPACE = String.fromCharCode(0xa0);

const letters = (text: string, hardSpace = false) =>
  [...text].map((ch, i) => ({ ch: hardSpace && ch === " " ? HARD_SPACE : ch, id: `${i}-${ch}` }));

export const fadeUpClass = "animate-fade-up motion-reduce:animate-none";
export const delayClass = (ms: number) =>
  `animate-delay-${Math.min(Math.round(ms / DELAY_STEP_MS) * DELAY_STEP_MS, DELAY_MAX_MS)}`;

export function RiseText({ text, delay = 0 }: { text: string; delay?: number }) {
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="inline-block overflow-hidden pb-descender -mb-descender">
        {letters(text, true).map((l, i) => (
          <span
            key={l.id}
            className={`inline-block animate-rise motion-reduce:animate-none ${delayClass(delay + i * RISE_STEP_MS)}`}
          >
            {l.ch}
          </span>
        ))}
      </span>
    </>
  );
}

export function ScrubLetters({ text }: { text: string }) {
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {letters(text).map((l) => (
          <span key={l.id} data-scrub-part>
            {l.ch}
          </span>
        ))}
      </span>
    </>
  );
}
