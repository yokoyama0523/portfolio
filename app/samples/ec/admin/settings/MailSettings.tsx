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
import { Page } from "../page/Page";
import { PageBlock } from "../page/PageBlock";
import { PageLayout } from "../page/PageLayout";
import { PageTitle } from "../page/PageTitle";
import type { ScreenProps } from "../screens";
import { MailEditor } from "./mail/MailEditor";
import { seedOf, useMails } from "./useMails";

const text = settingsPage.mail;
function MailList({ title }: { title: string }) {
  const { mails, save } = useMails();
  return (
    <Page>
      <PageTitle>{title}</PageTitle>
      <PageLayout>
        <PageBlock column="main" title={text.listTitle} description={text.lead} flush>
          <ItemGroup>
            {mails.map((mail, index) => {
              const seed = seedOf(mail.id);
              const name = seed?.name ?? mail.id;
              return (
                <Fragment key={mail.id}>
                  {index > 0 && <ItemSeparator />}
                  <Item role="listitem" className="rounded-none px-6">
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
        </PageBlock>
        <PageBlock column="side" title={text.sender}>
          <p className="grid gap-1 text-sm">
            <span>{text.senderName}</span>
            <span className="font-en text-muted-foreground">{text.senderAddress}</span>
          </p>
        </PageBlock>
      </PageLayout>
    </Page>
  );
}

function MailPage({ id }: { id: string }) {
  const { ready, mails, save } = useMails();
  const mail = mails.find((item) => item.id === id);
  if (!ready) return null;
  if (!mail)
    return (
      <Page>
        <PageTitle>{text.back}</PageTitle>
        <EmptyState title={text.notFound} />
      </Page>
    );
  return (
    <MailEditor
      key={mail.id}
      title={seedOf(mail.id)?.name ?? mail.id}
      mail={mail}
      onSave={(changes) => save(mail.id, changes)}
    />
  );
}

export function MailSettings({ title, id }: ScreenProps) {
  return id ? <MailPage id={id} /> : <MailList title={title} />;
}
