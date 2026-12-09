import { type RefObject, useEffect } from "react";

export type ScrubStart = "enter" | "top" | "pin" | "read";

type Options = { track: RefObject<HTMLElement | null>; start: ScrubStart };

const LENGTH = 1000;

export const scrubProgress = (box: DOMRect, view: number, start: ScrubStart) => {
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
    const animation = element.animate(keyframes, { duration: LENGTH, fill: "both" });
    animation.pause();
    let frame = 0;
    const update = () => {
      frame = 0;
      const progress = scrubProgress(range.getBoundingClientRect(), window.innerHeight, start);
      animation.currentTime = progress * LENGTH;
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
      animation.cancel();
    };
  }, [target, keyframes, track, start]);
}
