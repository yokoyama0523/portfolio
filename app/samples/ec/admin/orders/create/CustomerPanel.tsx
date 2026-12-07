import { useId, useState } from "react";
import { Button } from "../../../components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandInput,
  CommandItem,
  CommandList,
} from "../../../components/ui/command";
import { Input } from "../../../components/ui/input";
import { ordersPage } from "../../../content/office/orders";
import { FormRow } from "../../common/FormRow";
import { Person } from "../../common/Person";
import { PageBlock } from "../../page/PageBlock";
import type { OrderDraft } from "./useOrderDraft";

const text = ordersPage.create;

function MemberSearch({ customer }: { customer: OrderDraft["customer"] }) {
  const [query, setQuery] = useState("");
  const found = customer.findMembers(query);
  return (
    <div className="grid gap-3">
      <Command shouldFilter={false} className="rounded-md border">
        <CommandInput placeholder={text.find} value={query} onValueChange={setQuery} />
        {query.trim() && (
          <CommandList>
            <CommandEmpty>{text.findEmpty}</CommandEmpty>
            {found.map(([key, user]) => (
              <CommandItem key={key} value={key} onSelect={() => customer.chooseMember(key)}>
                <Person name={user.name} sub={key} />
              </CommandItem>
            ))}
          </CommandList>
        )}
      </Command>
      <Button
        variant="link"
        className="h-auto justify-self-start p-0"
        onClick={customer.startGuest}
      >
        {text.newCustomer}
      </Button>
    </div>
  );
}

export function CustomerPanel({ customer }: { customer: OrderDraft["customer"] }) {
  const emailId = useId();
  const change = (
    <Button variant="ghost" size="sm" onClick={customer.clearCustomer}>
      {text.change}
    </Button>
  );

  if (customer.member)
    return (
      <PageBlock title={text.customer} action={change}>
        <Person name={customer.member.name} sub={customer.email} />
      </PageBlock>
    );

  if (customer.guest)
    return (
      <PageBlock title={text.customer} action={change}>
        <FormRow id={emailId} label={text.email}>
          <Input
            id={emailId}
            type="email"
            className="font-en"
            value={customer.email}
            onChange={(event) => customer.setEmail(event.target.value)}
          />
        </FormRow>
      </PageBlock>
    );

  return (
    <PageBlock title={text.customer}>
      <MemberSearch customer={customer} />
    </PageBlock>
  );
}
