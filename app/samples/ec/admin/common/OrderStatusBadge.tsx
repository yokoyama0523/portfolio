import { orderTone } from "./orderTone";
import { StatusBadge } from "./StatusBadge";

export function OrderStatusBadge({ status }: { status: string }) {
  return (
    <StatusBadge tone={orderTone(status)} dot>
      {status}
    </StatusBadge>
  );
}
