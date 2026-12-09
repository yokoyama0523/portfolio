import { type RefObject, useEffect } from "react";
import { scrubProgress } from "./useScrub";

const LENGTH = 1000;
const LINE = { gap: 140, length: 480 };
const LABEL = { from: 640, length: 320 };

export function useMarkScrub(
  drawing: RefObject<SVGSVGElement | null>,
  track: RefObject<HTMLElement | null>,
  mark: string,
) {
  useEffect(() => {
    const svg = drawing.current;
    const range = track.current;
    if (!svg || !range) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const group = svg.querySelector(`[data-mark="${mark}"]`);
    if (!group) return;
    const lines = [...group.querySelectorAll<SVGElement>("[data-line]")];
    const labels = [...group.querySelectorAll<SVGElement>("[data-label]")];
    const animations = [
      ...lines.map((line, i) =>
        line.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], {
          delay: i * LINE.gap,
          duration: LINE.length,
          fill: "both",
        }),
      ),
      ...labels.map((label) =>
        label.animate([{ opacity: 0 }, { opacity: 1 }], {
          delay: LABEL.from,
          duration: LABEL.length,
          fill: "both",
        }),
      ),
    ];
    for (const animation of animations) animation.pause();
    let frame = 0;
    const update = () => {
      frame = 0;
      const progress = scrubProgress(range.getBoundingClientRect(), window.innerHeight, "read");
      for (const animation of animations) animation.currentTime = progress * LENGTH;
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
      for (const animation of animations) animation.cancel();
    };
  }, [drawing, track, mark]);
}
