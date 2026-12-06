import type { ReactNode } from "react";

export function Notice({ title, children }: { title: string; children: ReactNode }) {
  return (
    <main className="mx-auto max-w-legacy px-gut py-20">
      <h1 className="mb-5 font-min text-24 font-normal tracking-20">{title}</h1>
      {children}
    </main>
  );
}
