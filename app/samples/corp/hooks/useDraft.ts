import { useState } from "react";

export function useDraft<T>(saved: T) {
  const [draft, setDraft] = useState<T | null>(null);
  const value = draft ?? saved;
  const dirty = draft !== null && JSON.stringify(draft) !== JSON.stringify(saved);
  return {
    value,
    dirty,
    set: (next: T) => setDraft(next),
    reset: () => setDraft(null),
  };
}
