import { ChevronDownIcon } from "lucide-react";
import { toast } from "sonner";
import { Button } from "../../components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../../components/ui/dropdown-menu";
import { adminPage, quoteStatuses } from "../../content/admin";
import { type StaffId, staff } from "../../content/staff";
import { officeActions, type QuoteStatus } from "../../store/office";
import { staffName } from "../../store/requests";
import type { QuoteRow } from "./useQuoteList";

const text = adminPage.quotes.bulk;

const settable = quoteStatuses.filter((item) => item.id !== "answered");

type Props = { rows: QuoteRow[]; clear: () => void };

export function QuoteBulkActions({ rows, clear }: Props) {
  const ids = rows.map((row) => row.quote.id);
  const assign = (owner: StaffId | "") => {
    officeActions.setOwner("quotes", ids, owner);
    toast.success(text.ownerDone(ids.length, staffName(owner)));
    clear();
  };
  const move = (status: QuoteStatus, label: string) => {
    officeActions.setQuoteStatus(ids, status);
    toast.success(text.statusDone(ids.length, label));
    clear();
  };
  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="sm">
            {text.owner}
            <ChevronDownIcon />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start">
          {staff.map((member) => (
            <DropdownMenuItem key={member.id} onSelect={() => assign(member.id)}>
              {member.name}
              <span className="ml-auto pl-4 text-xs text-muted-foreground">{member.role}</span>
            </DropdownMenuItem>
          ))}
          <DropdownMenuSeparator />
          <DropdownMenuItem onSelect={() => assign("")}>
            {adminPage.common.unassigned}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="sm">
            {text.status}
            <ChevronDownIcon />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start">
          {settable.map((item) => (
            <DropdownMenuItem key={item.id} onSelect={() => move(item.id, item.label)}>
              {item.label}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );
}
