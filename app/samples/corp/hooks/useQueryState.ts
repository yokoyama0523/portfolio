import { useSearchParams } from "react-router";

export function useQueryState(key: string) {
  const [params, setParams] = useSearchParams();
  const set = (next: string) =>
    setParams(
      (current) => {
        const updated = new URLSearchParams(current);
        if (next) updated.set(key, next);
        else updated.delete(key);
        return updated;
      },
      { replace: true, preventScrollReset: true },
    );
  return [params.get(key) ?? "", set] as const;
}
