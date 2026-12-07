import { EllipsisIcon, PlayIcon } from "lucide-react";
import { toast } from "sonner";
import { Button } from "../../components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "../../components/ui/dropdown-menu";
import { adminPage, quoteStatuses } from "../../content/admin";
import { officeActions, type Quote, type QuoteStatus } from "../../store/office";

const text = adminPage.quote.actions;

const settable = quoteStatuses.filter((item) => item.id !== "answered");

export function QuoteActions({ quote }: { quote: Quote }) {
  const move = (status: QuoteStatus, done: string) => {
    officeActions.setQuoteStatus([quote.id], status);
    toast.success(done);
  };
  return (
    <>
      {quote.status === "new" && (
        <Button onClick={() => move("estimating", text.started)}>
          <PlayIcon />
          {text.start}
        </Button>
      )}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="icon" aria-label={adminPage.common.more}>
            <EllipsisIcon />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="min-w-44">
          <DropdownMenuLabel>{adminPage.common.status}</DropdownMenuLabel>
          <DropdownMenuRadioGroup
            value={quote.status}
            onValueChange={(value) => {
              const item = settable.find((status) => status.id === value);
              if (item) move(item.id, adminPage.quote.reply.decided(item.label));
            }}
          >
            {settable.map((item) => (
              <DropdownMenuRadioItem key={item.id} value={item.id}>
                {item.label}
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );
}
