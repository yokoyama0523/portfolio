import type { ReactNode } from "react";
import { toast } from "sonner";
import { Textarea } from "../../components/ui/textarea";
import { settingsPage } from "../../content/office/settings";
import { paths } from "../../content/paths";
import type { Policy } from "../../store/office/types";
import { CountTabs } from "../common/CountTabs";
import { LeaveGuard } from "../common/LeaveGuard";
import { PageHeader } from "../common/PageHeader";
import { Panel } from "../common/Panel";
import { SaveBar } from "../common/SaveBar";
import type { ScreenProps } from "../screens";
import { dateStamp } from "../stats";
import { useDraft } from "../useDraft";
import { policyTitle, usePolicies } from "./usePolicies";

const text = settingsPage.policies;
const tabPath = (id: string) => paths.admin("settings", "policies", id);

type EditorProps = { policy: Policy; tabs: ReactNode; onSave: (body: string) => void };

function PolicyEditor({ policy, tabs, onSave }: EditorProps) {
  const { draft, setDraft, dirty, reset } = useDraft(policy.body);
  return (
    <>
      <Panel flush>
        <div className="border-b px-4 py-3">{tabs}</div>
        <div className="grid gap-2 p-5">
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
      </Panel>
      <SaveBar
        dirty={dirty}
        onDiscard={reset}
        onSave={() => {
          onSave(draft);
          toast.success(settingsPage.saved);
        }}
      />
      <LeaveGuard when={dirty} />
    </>
  );
}

export function PolicySettings({ title, id }: ScreenProps) {
  const { policies, save } = usePolicies();
  const policy = policies.find((item) => item.id === id) ?? policies[0];
  return (
    <>
      <PageHeader title={title} description={text.lead} />
      {policy && (
        <PolicyEditor
          key={policy.id}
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
      )}
    </>
  );
}
