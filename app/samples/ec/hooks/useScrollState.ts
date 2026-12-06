import { useEffect, useState } from "react";

const HIDE_AFTER_PX = 160;
const OVER_UNTIL_PX = 24;
const JITTER_PX = 6;

export function useScrollState() {
  const [state, setState] = useState({ hidden: false, top: true });
  useEffect(() => {
    let last = window.scrollY;
    let frame = 0;
    const read = () => {
      const y = window.scrollY;
      const top = y < OVER_UNTIL_PX;
      if (Math.abs(y - last) < JITTER_PX) {
        setState((s) => (s.top === top ? s : { ...s, top }));
        return;
      }
      setState({ hidden: y > last && y > HIDE_AFTER_PX, top });
      last = y;
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);
  return state;
}
