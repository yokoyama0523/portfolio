import { SearchIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { Button } from "../../components/ui/button";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "../../components/ui/command";
import { Kbd } from "../../components/ui/kbd";
import { products } from "../../content/catalog";
import { officeShell as text } from "../../content/office/nav";
import { paths } from "../../content/paths";
import { useOffice } from "../../store/office/OfficeContext";
import { yen } from "../../store/pricing";
import { useShop } from "../../store/ShopContext";
import { Person } from "../common/Person";
import { Thumb } from "../common/Thumb";
import { newestFirst } from "../stats";

export function AdminSearch() {
  const { orders, users } = useShop();
  const office = useOffice();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === text.shortcutKey && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        setOpen((current) => !current);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const go = (to: string) => {
    setOpen(false);
    setQuery("");
    navigate(to);
  };
  const keyword = query.trim();

  return (
    <>
      <Button
        variant="outline"
        className="h-9 w-search justify-start gap-2 bg-background px-3 font-normal text-muted-foreground shadow-none max-xl:w-64 max-md:w-9 max-md:px-0 max-md:justify-center"
        onClick={() => setOpen(true)}
        aria-label={text.search}
      >
        <SearchIcon />
        <span className="flex-1 truncate text-left max-md:hidden">{text.search}</span>
        <Kbd className="max-md:hidden">{text.shortcut}</Kbd>
      </Button>
      <CommandDialog
        open={open}
        onOpenChange={setOpen}
        title={text.searchTitle}
        description={text.searchLead}
      >
        <CommandInput placeholder={text.search} value={query} onValueChange={setQuery} />
        <CommandList>
          <CommandEmpty>{text.searchEmpty}</CommandEmpty>
          {keyword && (
            <CommandGroup heading={text.actions} forceMount>
              <CommandItem
                forceMount
                value={`search ${keyword}`}
                onSelect={() =>
                  go(paths.admin("orders", "", "", new URLSearchParams({ q: keyword }).toString()))
                }
              >
                <SearchIcon />
                {text.searchIn(keyword)}
              </CommandItem>
            </CommandGroup>
          )}
          <CommandGroup heading={text.searchGroups.orders}>
            {newestFirst(orders.all).map((order) => (
              <CommandItem
                key={order.no}
                value={`${order.no} ${order.name} ${order.email}`}
                onSelect={() => go(paths.admin("orders", "detail", order.no))}
              >
                <Person name={order.name} sub={order.no} />
                <span className="ml-auto font-en tabular-nums">{yen(order.total)}</span>
              </CommandItem>
            ))}
          </CommandGroup>
          <CommandGroup heading={text.searchGroups.customers}>
            {Object.entries(users).map(([email, user]) => (
              <CommandItem
                key={email}
                value={`${user.name} ${user.kana} ${email}`}
                onSelect={() => go(paths.admin("customers", "detail", email))}
              >
                <Person name={user.name} sub={email} />
              </CommandItem>
            ))}
          </CommandGroup>
          <CommandGroup heading={text.searchGroups.products}>
            {products.map((product) => (
              <CommandItem
                key={product.id}
                value={`${product.name} ${office.data?.products[product.id]?.code ?? ""} ${product.category}`}
                onSelect={() => go(paths.admin("products", "edit", product.id))}
              >
                <Thumb id={product.id} className="w-6" />
                <span className="grid min-w-0">
                  <span className="truncate">{product.name}</span>
                  <span className="text-xs text-muted-foreground">
                    {office.data?.products[product.id]?.code}
                  </span>
                </span>
                <span className="ml-auto font-en tabular-nums">{yen(product.price)}</span>
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  );
}
