import { type RefObject, useEffect } from "react";

const RANGE = 10000;
const EASE = 9;

const slide = (axis: "x" | "y"): Keyframe[] =>
  axis === "x"
    ? [{ translate: "0px 0px" }, { translate: `${RANGE}px 0px` }]
    : [{ translate: "0px 0px" }, { translate: `0px ${RANGE}px` }];

export function usePointerFollow(
  x: RefObject<HTMLElement | null>,
  y: RefObject<HTMLElement | null>,
) {
  useEffect(() => {
    const across = x.current;
    const down = y.current;
    if (!across || !down) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const moveX = across.animate(slide("x"), { duration: RANGE, fill: "both" });
    const moveY = down.animate(slide("y"), { duration: RANGE, fill: "both" });
    moveX.pause();
    moveY.pause();
    const target = { x: 0, y: 0 };
    const shown = { x: 0, y: 0 };
    let frame = 0;
    let last = 0;
    let placed = false;
    const step = (now: number) => {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
      last = now;
      const rate = reduced || !placed ? 1 : 1 - Math.exp(-dt * EASE);
      placed = true;
      shown.x += (target.x - shown.x) * rate;
      shown.y += (target.y - shown.y) * rate;
      moveX.currentTime = shown.x;
      moveY.currentTime = shown.y;
      const settled = Math.abs(target.x - shown.x) + Math.abs(target.y - shown.y) < 0.5;
      frame = settled ? 0 : requestAnimationFrame(step);
    };
    const onMove = (event: PointerEvent) => {
      target.x = event.clientX;
      target.y = event.clientY;
      if (!frame) {
        last = 0;
        frame = requestAnimationFrame(step);
      }
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      moveX.cancel();
      moveY.cancel();
    };
  }, [x, y]);
}
