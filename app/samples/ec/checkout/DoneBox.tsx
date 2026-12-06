import type { ReactNode } from "react";

export function DoneBox({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto mt-6 max-w-box border border-line px-5 py-4 text-left text-12.5">
      {children}
    </div>
  );
}
