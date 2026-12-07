import type { Client } from "../../store/office";

export function ClientCell({ client }: { client: Client }) {
  return (
    <span className="grid w-48 max-w-full leading-tight max-sm:w-28">
      <span className="truncate font-medium">{client.company}</span>
      <span className="truncate text-xs text-muted-foreground">{client.name}</span>
    </span>
  );
}
