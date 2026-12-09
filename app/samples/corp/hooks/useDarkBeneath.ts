import { useEffect, useState } from "react";

export function useDarkBeneath(line: number) {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const update = () => {
      const surfaces = document.querySelectorAll<HTMLElement>("[data-surface='dark']");
      const beneath = [...surfaces].some((surface) => {
        const { top, bottom } = surface.getBoundingClientRect();
        return top <= line && bottom > line;
      });
      setDark(beneath);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [line]);
  return dark;
}
