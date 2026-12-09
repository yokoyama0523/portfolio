import { type RefObject, useEffect } from "react";

type Start = "enter" | "top";

type Options = { track: RefObject<HTMLElement | null>; start: Start };

const LENGTH = 1000;

const progressOf = (box: DOMRect, view: number, start: Start) => {
  const value = start === "top" ? -box.top / box.height : (view - box.top) / (view + box.height);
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
      const progress = progressOf(range.getBoundingClientRect(), window.innerHeight, start);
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
