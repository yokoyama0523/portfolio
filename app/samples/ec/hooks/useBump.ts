import { useEffect, useRef, useState } from "react";

export function useBump(count: number) {
  const before = useRef(count);
  const [bump, setBump] = useState(0);
  useEffect(() => {
    if (count > before.current) setBump((n) => n + 1);
    before.current = count;
  }, [count]);
  return bump;
}
