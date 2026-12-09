import { useRef } from "react";
import { Img } from "../components/Img";
import { lathe } from "../content/lathe";
import { useScrub } from "../hooks/useScrub";
import { useLathe } from "./useLathe";

const drift: Keyframe[] = [{ transform: "translateY(0)" }, { transform: "translateY(22%)" }];

export function LatheStage() {
  const root = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const { failed, part } = useLathe(canvas, root);
  const current = lathe.parts.find((item) => item.id === part) ?? lathe.parts[0];
  useScrub(frame, drift, { track: root, start: "top" });

  return (
    <div ref={root} className="absolute inset-0">
      <div ref={frame} role="img" aria-label={lathe.label} className="absolute inset-0">
        {failed ? (
          <Img
            image={lathe.fallback}
            priority
            className="size-full object-cover max-md:object-hero"
          />
        ) : (
          <canvas ref={canvas} className="absolute inset-0 size-full" />
        )}
      </div>
      <div className="pointer-events-none absolute inset-0 bg-hero-veil max-md:bg-hero-veil-narrow" />
      {failed ? null : (
        <p className="absolute right-gut bottom-hero z-10 grid justify-items-end gap-1 font-got text-11.5 tracking-6 text-on-dark-3 max-md:top-22 max-md:right-auto max-md:bottom-auto max-md:left-gut max-md:justify-items-start motion-safe:animate-fade lag-2600">
          <span
            key={current.id}
            className="grid justify-items-end gap-1 motion-safe:animate-fade max-md:justify-items-start"
          >
            <span className="tnum text-sky">
              {lathe.drawingPrefix} {current.drawing}
            </span>
            <span className="flex gap-3">
              <span>{current.name}</span>
              <span>{current.material}</span>
            </span>
          </span>
        </p>
      )}
    </div>
  );
}
