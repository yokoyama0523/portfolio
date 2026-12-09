import { type RefObject, useCallback, useEffect, useRef, useState } from "react";
import { type LatheMaterialId, lathe as text } from "../content/lathe";
import type { Lathe } from "./scene";

type Refs = {
  canvas: RefObject<HTMLCanvasElement | null>;
  overlay: RefObject<HTMLCanvasElement | null>;
  frame: RefObject<HTMLElement | null>;
};

export function useLathe({ canvas, overlay, frame }: Refs, material: LatheMaterialId) {
  const lathe = useRef<Lathe | null>(null);
  const chosen = useRef(material);
  const [failed, setFailed] = useState(false);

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
          text,
          material: chosen.current,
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
  }, [canvas, overlay, frame]);

  useEffect(() => {
    if (chosen.current === material) return;
    chosen.current = material;
    lathe.current?.setMaterial(material);
  }, [material]);

  const replay = useCallback(() => lathe.current?.replay(), []);

  return { failed, replay };
}
