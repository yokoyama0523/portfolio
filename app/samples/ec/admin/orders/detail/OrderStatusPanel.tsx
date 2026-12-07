import { useState } from "react";
import { toast } from "sonner";
import { Button } from "../../../components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../components/ui/select";
import { ordersPage } from "../../../content/office/orders";
import { orderStatuses } from "../../../content/orderStatus";
import type { Order } from "../../../store/types";
import { PageBlock } from "../../page/PageBlock";
import { useOrderActions } from "../useOrderActions";

const text = ordersPage.detail;

export function OrderStatusPanel({ order }: { order: Order }) {
  const actions = useOrderActions();
  const [status, setStatus] = useState(order.status);
  return (
    <PageBlock title={text.status}>
      <div className="flex gap-2">
        <Select value={status} onValueChange={setStatus}>
          <SelectTrigger className="flex-1" aria-label={text.status}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {orderStatuses.map((item) => (
              <SelectItem key={item} value={item}>
                {item}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Button
          disabled={status === order.status}
          onClick={() => {
            actions.setStatus(order, status);
            toast.success(text.saved(order.no));
          }}
        >
          {text.save}
        </Button>
      </div>
    </PageBlock>
  );
}
