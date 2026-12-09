import { RotateCcwIcon } from "lucide-react";
import { useRef, useState } from "react";
import { Img } from "../components/Img";
import { Button } from "../components/ui/button";
import { ToggleGroup, ToggleGroupItem } from "../components/ui/toggle-group";
import { type LatheMaterialId, lathe } from "../content/lathe";
import { useScrub } from "../hooks/useScrub";
import { useLathe } from "./useLathe";

const drift: Keyframe[] = [{ transform: "translateY(0)" }, { transform: "translateY(22%)" }];

const ids = new Set<string>(lathe.materials.map((material) => material.id));

const isMaterial = (value: string): value is LatheMaterialId => ids.has(value);

export function LatheStage() {
  const root = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const overlay = useRef<HTMLCanvasElement>(null);
  const [material, setMaterial] = useState<LatheMaterialId>(lathe.materials[0].id);
  const { failed, replay } = useLathe({ canvas, overlay, frame: root }, material);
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
      <div className="pointer-events-none absolute inset-0 bg-hero-veil" />
      {failed ? null : (
        <div className="absolute right-gut bottom-hero z-10 flex items-center gap-3 controls-dark max-md:top-28 max-md:right-auto max-md:bottom-auto max-md:left-gut motion-safe:animate-fade lag-1800">
          <ToggleGroup
            type="single"
            size="sm"
            value={material}
            onValueChange={(value) => {
              if (isMaterial(value)) setMaterial(value);
            }}
            aria-label={lathe.materialsLabel}
            className="border border-on-dark-4"
          >
            {lathe.materials.map((item) => (
              <ToggleGroupItem
                key={item.id}
                value={item.id}
                className="px-3 font-got text-12 tracking-4 text-on-dark max-md:px-2 max-md:text-11"
              >
                {item.label}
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
      )}
    </div>
  );
}
