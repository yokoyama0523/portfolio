import { type RefObject, useEffect, useState } from "react";
import { type LathePartId, lathe } from "../content/lathe";
import type { Lathe } from "./scene";

const OPENING = 1.5;
const order = lathe.parts.map((part) => part.id);

export function useLathe(
  canvas: RefObject<HTMLCanvasElement | null>,
  frame: RefObject<HTMLElement | null>,
) {
  const [failed, setFailed] = useState(false);
  const [part, setPart] = useState<LathePartId>(order[0]);

  useEffect(() => {
    const base = canvas.current;
    const area = frame.current;
    if (!base || !area) return;
    const mounted = performance.now();
    let disposed = false;
    let lathe: Lathe | null = null;
    let observer: IntersectionObserver | null = null;
    import("./scene")
      .then(({ createLathe }) => {
        if (disposed) return;
        lathe = createLathe(base, {
          reduced: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
          delay: Math.max(0, OPENING - (performance.now() - mounted) / 1000),
          order,
          onPart: setPart,
        });
        if (!lathe) {
          setFailed(true);
          return;
        }
        const created = lathe;
        observer = new IntersectionObserver((entries) => {
          created.setActive(entries.some((entry) => entry.isIntersecting));
        });
        observer.observe(area);
      })
      .catch(() => setFailed(true));
    return () => {
      disposed = true;
      observer?.disconnect();
      lathe?.dispose();
    };
  }, [canvas, frame]);

  return { failed, part };
}
