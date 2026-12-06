import type { ReactNode } from "react";

export function FilterHeading({ children }: { children: ReactNode }) {
  return (
    <h3 className="mb-2.5 border-t border-line pt-5 font-en text-10.5 font-normal tracking-20 uppercase">
      {children}
    </h3>
  );
}
