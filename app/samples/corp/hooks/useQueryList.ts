import { useQueryState } from "./useQueryState";

export function useQueryList(key: string) {
  const [value, set] = useQueryState(key);
  const list = value ? value.split(",") : [];
  return [list, (next: string[]) => set(next.join(","))] as const;
}
