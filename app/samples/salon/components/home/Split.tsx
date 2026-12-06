import type { ReactNode } from "react";

export function Split({ children }: { children: ReactNode }) {
  return (
    <div className="grid grid-cols-split items-start gap-split max-md:grid-cols-one max-md:gap-6">
      {children}
    </div>
  );
}
