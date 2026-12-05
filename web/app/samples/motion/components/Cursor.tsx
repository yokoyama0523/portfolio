import { useEffect, useRef, useState } from "react";
import { cx } from "~/samples/shared/cx";
import { gsap } from "../animation";

const FOLLOW_SECONDS = 0.15;

export function Cursor() {
  const root = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);

  useEffect(() => {
    document.body.classList.add("has-cursor");
    const move = (event: PointerEvent) =>
      gsap.to(root.current, {
        x: event.clientX,
        y: event.clientY,
        duration: FOLLOW_SECONDS,
        ease: "none",
      });
    const over = (event: PointerEvent) => {
      const hit = (event.target as Element).closest<HTMLElement>("a, [data-cur]");
      setLabel(hit ? (hit.dataset.cur ?? "") : null);
    };
    window.addEventListener("pointermove", move);
    document.addEventListener("pointerover", over);
    return () => {
      document.body.classList.remove("has-cursor");
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", over);
    };
  }, []);

  const on = label !== null;
  return (
    <div
      ref={root}
      className="pointer-events-none fixed top-0 left-0 z-90 mix-blend-difference"
      aria-hidden="true"
    >
      <div
        className={cx(
          "absolute -top-5.5 -left-5.5 size-11 rounded-circle border border-white transition-ring duration-350",
          on && "scale-180 bg-white-soft",
        )}
      />
      <div className="absolute -top-1 -left-1 size-2 rounded-circle bg-white" />
      <div
        className={cx(
          "absolute -top-2 left-7.5 text-11 tracking-14 whitespace-nowrap text-white transition-opacity duration-300",
          on ? "opacity-100" : "opacity-0",
        )}
      >
        {label}
      </div>
    </div>
  );
}
