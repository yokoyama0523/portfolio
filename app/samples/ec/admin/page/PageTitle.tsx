import type { ReactNode } from "react";

export function PageTitle({ children }: { children: ReactNode }) {
  return (
    <h1 className="flex flex-wrap items-center gap-x-3 gap-y-1 break-words text-2xl font-semibold leading-tight tracking-tight">
      {children}
    </h1>
  );
}
