import { RotateCcwIcon } from "lucide-react";
import { useRef, useState } from "react";
import { Img } from "../components/Img";
import { Button } from "../components/ui/button";
import { ToggleGroup, ToggleGroupItem } from "../components/ui/toggle-group";
import { type LathePartId, lathe } from "../content/lathe";
import { useScrub } from "../hooks/useScrub";
import { LatheSteps } from "./LatheSteps";
import { useLathe } from "./useLathe";

const drift: Keyframe[] = [{ transform: "translateY(0)" }, { transform: "translateY(22%)" }];

const ids = new Set<string>(lathe.parts.map((part) => part.id));

const isPart = (value: string): value is LathePartId => ids.has(value);

export function LatheStage() {
  const root = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const overlay = useRef<HTMLCanvasElement>(null);
  const [partId, setPartId] = useState<LathePartId>(lathe.parts[0].id);
  const { failed, replay, step, meter } = useLathe({ canvas, overlay, frame: root }, partId);
  const part = lathe.parts.find((item) => item.id === partId) ?? lathe.parts[0];
  useScrub(frame, drift, { track: root, start: "top" });

  return (
    <div ref={root} className="absolute inset-0">
      <div
        ref={frame}
        role="img"
        aria-label={lathe.label}
        className="absolute inset-0 motion-safe:animate-fade lag-200 animation-duration-1600"
      >
        {failed ? (
          <Img
            image={lathe.fallback}
            priority
            className="size-full object-cover max-md:object-hero"
          />
        ) : (
          <>
            <canvas ref={canvas} className="absolute inset-0 size-full" />
            <canvas ref={overlay} className="absolute inset-0 size-full" />
          </>
        )}
      </div>
      <div className="pointer-events-none absolute inset-0 bg-hero-veil max-md:bg-hero-veil-narrow" />
      {failed ? null : (
        <div className="absolute right-gut bottom-hero z-10 flex flex-col items-end gap-5 controls-dark max-md:top-24 max-md:bottom-auto max-md:left-gut max-md:items-stretch max-md:gap-3 motion-safe:animate-fade lag-1800">
          <LatheSteps current={step} meter={meter} part={part} />
          <div className="flex items-center gap-3">
            <ToggleGroup
              type="single"
              size="sm"
              value={partId}
              onValueChange={(value) => {
                if (isPart(value)) setPartId(value);
              }}
              aria-label={lathe.partsLabel}
              className="border border-on-dark-4 max-md:flex-1"
            >
              {lathe.parts.map((item) => (
                <ToggleGroupItem
                  key={item.id}
                  value={item.id}
                  className="px-3.5 font-got text-12 tracking-4 text-on-dark max-md:flex-1 max-md:px-2 max-md:text-11.5"
                >
                  {item.short}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
            <Button
              variant="outline"
              size="sm"
              onClick={replay}
              className="rounded-none border-on-dark-4 font-got text-12 tracking-4 max-md:size-8 max-md:px-0 motion-reduce:hidden"
            >
              <RotateCcwIcon />
              <span className="max-md:sr-only">{lathe.replay}</span>
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
