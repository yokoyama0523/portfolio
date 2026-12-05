import { cx } from "~/samples/shared/cx";

export type ClockFace = { time: string; label: string } | null;

export function Clock({ face, fallback }: { face: ClockFace; fallback: NonNullable<ClockFace> }) {
  const shown = face ?? fallback;
  return (
    <div
      className={cx(
        "fixed bottom-11 left-gut z-20 font-min leading-none text-white mix-blend-difference transition-opacity duration-600 max-lg:right-5 max-lg:bottom-5 max-lg:left-auto",
        !face && "opacity-0",
      )}
      aria-live="polite"
    >
      <b className="block text-clock font-normal tracking-2 max-lg:text-30">{shown.time}</b>
      <small className="mt-2.5 block font-got text-10.5 tracking-30 opacity-70 max-lg:hidden">
        {shown.label}
      </small>
    </div>
  );
}
