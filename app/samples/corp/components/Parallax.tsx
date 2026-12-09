import { type ReactNode, useRef } from "react";
import { useScrub } from "../hooks/useScrub";

const drift: Keyframe[] = [
  { transform: "translateY(-7%) scale(1.16)" },
  { transform: "translateY(7%) scale(1.16)" },
];

export function Parallax({ children }: { children: ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const layer = useRef<HTMLDivElement>(null);
  useScrub(layer, drift, { track, start: "enter" });
  return (
    <div ref={track} className="size-full">
      <div ref={layer} className="size-full">
        {children}
      </div>
    </div>
  );
}
