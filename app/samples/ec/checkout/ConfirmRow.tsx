import type { ReactNode } from "react";

type Props = { label: ReactNode; action?: ReactNode; children: ReactNode };

export function ConfirmRow({ label, action, children }: Props) {
  return (
    <div className="mb-3 grid grid-cols-confirm items-start gap-x-3 gap-y-1.5 border border-line px-4 py-3.5 text-12.5">
      <b className="font-medium">{label}</b>
      <span>{children}</span>
      {action ?? <span />}
    </div>
  );
}
