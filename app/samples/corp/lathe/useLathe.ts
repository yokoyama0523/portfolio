import { type RefObject, useCallback, useEffect, useRef, useState } from "react";
import { type LathePartId, lathe as text } from "../content/lathe";
import type { Lathe } from "./scene";

type Refs = {
  canvas: RefObject<HTMLCanvasElement | null>;
  overlay: RefObject<HTMLCanvasElement | null>;
  frame: RefObject<HTMLElement | null>;
};

const METER = 1000;
const fill: Keyframe[] = [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }];
const stepIds = text.steps.map((step) => step.id);

export function useLathe({ canvas, overlay, frame }: Refs, part: LathePartId) {
  const lathe = useRef<Lathe | null>(null);
  const chosen = useRef(part);
  const shown = useRef(0);
  const meter = useRef<Animation | null>(null);
  const [failed, setFailed] = useState(false);
  const [step, setStep] = useState(0);

  const report = useCallback((index: number, progress: number) => {
    if (index !== shown.current) {
      shown.current = index;
      setStep(index);
      return;
    }
    if (meter.current) meter.current.currentTime = progress * METER;
  }, []);

  const attachMeter = useCallback((node: HTMLElement | null) => {
    meter.current?.cancel();
    meter.current = node ? node.animate(fill, { duration: METER, fill: "both" }) : null;
    meter.current?.pause();
  }, []);

  useEffect(() => {
    const base = canvas.current;
    const top = overlay.current;
    const area = frame.current;
    if (!base || !top || !area) return;
    let disposed = false;
    let observer: IntersectionObserver | null = null;
    import("./scene")
      .then(({ createLathe }) => {
        if (disposed) return;
        const created = createLathe(base, top, {
          reduced: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
          part: chosen.current,
          steps: stepIds,
          report,
        });
        if (!created) {
          setFailed(true);
          return;
        }
        lathe.current = created;
        observer = new IntersectionObserver((entries) => {
          created.setActive(entries.some((entry) => entry.isIntersecting));
        });
        observer.observe(area);
      })
      .catch(() => setFailed(true));
    return () => {
      disposed = true;
      observer?.disconnect();
      lathe.current?.dispose();
      lathe.current = null;
    };
  }, [canvas, overlay, frame, report]);

  useEffect(() => {
    if (chosen.current === part) return;
    chosen.current = part;
    lathe.current?.setPart(part);
  }, [part]);

  const replay = useCallback(() => lathe.current?.replay(), []);

  return { failed, replay, step, meter: attachMeter };
}
