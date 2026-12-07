import type { ReactNode } from "react";

type Props = { main: ReactNode; side: ReactNode };

export function Columns({ main, side }: Props) {
  return (
    <div className="grid items-start gap-6 lg:grid-cols-detail">
      <div className="grid min-w-0 gap-6">{main}</div>
      <div className="grid min-w-0 gap-6">{side}</div>
    </div>
  );
}
