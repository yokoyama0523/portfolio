import { useState } from "react";

const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);

export function useDraft<T>(source: T) {
  const [base, setBase] = useState(source);
  const [draft, setDraft] = useState(source);
  if (base !== source) {
    setBase(source);
    setDraft(source);
  }
  return {
    draft,
    setDraft,
    set: <K extends keyof T>(key: K, value: T[K]) =>
      setDraft((current) => ({ ...current, [key]: value })),
    dirty: !same(draft, source),
    reset: () => setDraft(source),
  };
}
