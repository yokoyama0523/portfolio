import { Fragment } from "react";
import { Link } from "react-router";
import { Button } from "../../components/ui/button";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemSeparator,
  ItemTitle,
} from "../../components/ui/item";
import { Switch } from "../../components/ui/switch";
import { settingsPage } from "../../content/office/settings";
import { paths } from "../../content/paths";
import { EmptyState } from "../common/EmptyState";
import { PageHeader } from "../common/PageHeader";
import { Panel } from "../common/Panel";
import type { ScreenProps } from "../screens";
import { MailEditor } from "./mail/MailEditor";
import { seedOf, useMails } from "./useMails";

const text = settingsPage.mail;
const listPath = paths.admin("settings", "mail");

function MailList({ title }: { title: string }) {
  const { mails, save } = useMails();
  return (
    <>
      <PageHeader title={title} description={text.lead} />
      <Panel>
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
          <span className="text-muted-foreground">{text.sender}</span>
          <span>{text.senderName}</span>
          <span className="font-en text-muted-foreground">{text.senderAddress}</span>
        </p>
      </Panel>
      <Panel flush>
        <ItemGroup>
          {mails.map((mail, index) => {
            const seed = seedOf(mail.id);
            const name = seed?.name ?? mail.id;
            return (
              <Fragment key={mail.id}>
                {index > 0 && <ItemSeparator />}
                <Item role="listitem" className="rounded-none px-5">
                  <ItemContent>
                    <ItemTitle>{name}</ItemTitle>
                    <ItemDescription>{seed?.when}</ItemDescription>
                  </ItemContent>
                  <ItemActions>
                    <span className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Switch
                        checked={mail.enabled}
                        aria-label={name}
                        onCheckedChange={(enabled) => save(mail.id, { enabled })}
                      />
                      {mail.enabled ? text.on : text.off}
                    </span>
                    <Button asChild variant="outline" size="sm">
                      <Link to={paths.admin("settings", "mail", mail.id)}>{text.edit}</Link>
                    </Button>
                  </ItemActions>
                </Item>
              </Fragment>
            );
          })}
        </ItemGroup>
      </Panel>
    </>
  );
}

function MailPage({ id }: { id: string }) {
  const { ready, mails, save } = useMails();
  const mail = mails.find((item) => item.id === id);
  const back = { to: listPath, label: text.back };
  if (!ready) return null;
  if (!mail)
    return (
      <>
        <PageHeader title={text.back} back={back} />
        <EmptyState title={text.notFound} />
      </>
    );
  return (
    <>
      <PageHeader title={seedOf(mail.id)?.name ?? mail.id} back={back} />
      <MailEditor key={mail.id} mail={mail} onSave={(changes) => save(mail.id, changes)} />
    </>
  );
}

export function MailSettings({ title, id }: ScreenProps) {
  return id ? <MailPage id={id} /> : <MailList title={title} />;
}
