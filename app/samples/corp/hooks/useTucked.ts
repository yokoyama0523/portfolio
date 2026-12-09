import { type RefObject, useEffect, useState } from "react";

const STEP = 6;

export function useTucked(target: RefObject<HTMLElement | null>, offset = 0) {
  const [tucked, setTucked] = useState(false);
  useEffect(() => {
    let last = window.scrollY;
    const update = () => {
      const element = target.current;
      const y = window.scrollY;
      if (!element || Math.abs(y - last) < STEP) return;
      setTucked(y > last && y > element.offsetHeight - offset);
      last = y;
    };
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [target, offset]);
  return tucked;
}
