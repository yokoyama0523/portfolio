import { letters } from "../lib/motion";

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
