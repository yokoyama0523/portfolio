import { type RefObject, useEffect, useState } from "react";

const defaults: IntersectionObserverInit = { rootMargin: "0px 0px -12% 0px" };

export function useInView(target: RefObject<Element | null>, options = defaults) {
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const element = target.current;
    if (!element || seen) return;
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        setSeen(true);
        observer.disconnect();
      }
    }, options);
    observer.observe(element);
    return () => observer.disconnect();
  }, [target, options, seen]);
  return seen;
}
