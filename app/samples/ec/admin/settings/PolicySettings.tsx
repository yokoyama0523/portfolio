import type { ReactNode } from "react";
import { toast } from "sonner";
import { Textarea } from "../../components/ui/textarea";
import { settingsPage } from "../../content/office/settings";
import { paths } from "../../content/paths";
import type { Policy } from "../../store/office/types";
import { CountTabs } from "../common/CountTabs";
import { LeaveGuard } from "../common/LeaveGuard";
import { DiscardItem } from "../page/DiscardItem";
import { Page } from "../page/Page";
import { PageActionBar } from "../page/PageActionBar";
import { PageBlock } from "../page/PageBlock";
import { PageTitle } from "../page/PageTitle";
import { SaveButton } from "../page/SaveButton";
import type { ScreenProps } from "../screens";
import { dateStamp } from "../stats";
import { useDraft } from "../useDraft";
import { policyTitle, usePolicies } from "./usePolicies";

const text = settingsPage.policies;
const tabPath = (id: string) => paths.admin("settings", "policies", id);

type EditorProps = {
  title: string;
  policy: Policy;
  tabs: ReactNode;
  onSave: (body: string) => void;
};

function PolicyEditor({ title, policy, tabs, onSave }: EditorProps) {
  const { draft, setDraft, dirty, reset } = useDraft(policy.body);
  return (
    <Page>
      <PageTitle>{title}</PageTitle>
      <PageActionBar menu={<DiscardItem dirty={dirty} onDiscard={reset} />}>
        <SaveButton
          dirty={dirty}
          onSave={() => {
            onSave(draft);
            toast.success(settingsPage.saved);
          }}
        />
      </PageActionBar>
      <PageBlock flush className="gap-0 py-0">
        <div className="border-b border-border/50 px-6 py-4">{tabs}</div>
        <div className="grid gap-2 p-6">
          <Textarea
            className="min-h-96 leading-relaxed"
            aria-label={policyTitle(policy.id)}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
          />
          <p className="font-en text-xs text-muted-foreground">
            {text.updated(dateStamp(policy.updated))}
          </p>
        </div>
      </PageBlock>
      <LeaveGuard when={dirty} />
    </Page>
  );
}

export function PolicySettings({ title, id }: ScreenProps) {
  const { policies, save } = usePolicies();
  const policy = policies.find((item) => item.id === id) ?? policies[0];
  if (!policy)
    return (
      <Page>
        <PageTitle>{title}</PageTitle>
      </Page>
    );
  return (
    <PolicyEditor
      key={policy.id}
      title={title}
      policy={policy}
      onSave={(body) => save(policy.id, body)}
      tabs={
        <CountTabs
          items={policies.map((item) => ({ id: item.id, label: policyTitle(item.id) }))}
          value={policy.id}
          label={title}
          hrefOf={tabPath}
        />
      }
    />
  );
}
