import { type RefObject, useEffect } from "react";

export type ScrubStart = "enter" | "top" | "pin" | "read";

type Options = { track: RefObject<HTMLElement | null>; start: ScrubStart };

export const SCRUB_LENGTH = 1000;

const progressOf = (box: DOMRect, view: number, start: ScrubStart) => {
  const value =
    start === "top"
      ? -box.top / box.height
      : start === "pin"
        ? -box.top / Math.max(1, box.height - view)
        : start === "read"
          ? (view * 0.88 - box.top) / (view * 0.42)
          : (view - box.top) / (view + box.height);
  return Math.min(1, Math.max(0, value));
};

export const followScroll = (
  range: HTMLElement,
  start: ScrubStart,
  apply: (progress: number) => void,
) => {
  let frame = 0;
  const update = () => {
    frame = 0;
    apply(progressOf(range.getBoundingClientRect(), window.innerHeight, start));
  };
  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(update);
  };
  update();
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", schedule);
  };
};

export function useScrub(
  target: RefObject<HTMLElement | null>,
  keyframes: Keyframe[],
  { track, start }: Options,
) {
  useEffect(() => {
    const element = target.current;
    const range = track.current;
    if (!element || !range) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const animation = element.animate(keyframes, { duration: SCRUB_LENGTH, fill: "both" });
    animation.pause();
    const stop = followScroll(range, start, (progress) => {
      animation.currentTime = progress * SCRUB_LENGTH;
    });
    return () => {
      stop();
      animation.cancel();
    };
  }, [target, keyframes, track, start]);
}
