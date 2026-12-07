import { MailIcon, PhoneIcon } from "lucide-react";
import { Fragment } from "react";
import { Button } from "../../components/ui/button";
import { adminPage } from "../../content/admin";
import type { Client } from "../../store/office";
import { Panel } from "../page/Panel";

const text = adminPage.client;

const rows = ["company", "dept", "name", "industry"] as const;

export function ClientPanel({ client }: { client: Client }) {
  return (
    <Panel
      title={text.title}
      action={
        <Button variant="outline" size="sm" asChild>
          <a href={`mailto:${client.email}`}>
            <MailIcon />
            {text.mail}
          </a>
        </Button>
      }
    >
      <dl className="grid grid-cols-field gap-x-3 gap-y-2.5 text-sm">
        {rows.map((key) => (
          <Fragment key={key}>
            <dt className="text-muted-foreground">{text[key]}</dt>
            <dd className="min-w-0 break-words">{client[key] || adminPage.common.none}</dd>
          </Fragment>
        ))}
        <dt className="text-muted-foreground">{text.tel}</dt>
        <dd>
          <a
            href={`tel:${client.tel}`}
            className="inline-flex items-center gap-1.5 text-blue tabular-nums underline-offset-4 hover:underline"
          >
            <PhoneIcon className="size-3.5" aria-hidden="true" />
            {client.tel}
          </a>
        </dd>
        <dt className="text-muted-foreground">{text.email}</dt>
        <dd className="min-w-0 break-all">
          <a
            href={`mailto:${client.email}`}
            className="text-blue underline-offset-4 hover:underline"
          >
            {client.email}
          </a>
        </dd>
      </dl>
    </Panel>
  );
}
