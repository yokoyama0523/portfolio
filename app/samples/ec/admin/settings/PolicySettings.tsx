import { useState } from "react";
import { policySeeds, settingsPage } from "../../content/office/settings";
import { ymd } from "../../lib/dates";
import { useOffice } from "../../store/office/OfficeContext";
import { useToast } from "../../ui/ToastContext";
import { Lead, Panel, SaveBar, Tabs, useDraft } from "../kit";
import { control, mute } from "../ui";

const text = settingsPage.policies;

export function PolicySettings() {
  const office = useOffice();
  const toast = useToast();
  const policies = office.data?.policies ?? [];
  const [tab, setTab] = useState(policies[0]?.id ?? "");
  const policy = policies.find((item) => item.id === tab) ?? policies[0];
  const { draft, setDraft, dirty, reset } = useDraft(policy?.body ?? "");
  const titleOf = (id: string) => policySeeds.find((item) => item.id === id)?.title ?? id;
  if (!policy) return null;
  return (
    <>
      <Lead>{text.lead}</Lead>
      <Panel flush>
        <div className="px-5 pt-3">
          <Tabs
            items={policies.map((item) => ({ id: item.id, label: titleOf(item.id) }))}
            value={policy.id}
            label={text.lead}
            onChange={(id) => {
              if (dirty && !window.confirm(settingsPage.unsaved)) return;
              setTab(id);
            }}
          />
        </div>
        <div className="grid gap-2 px-5 py-4">
          <textarea
            className={`${control} h-auto min-h-96 py-3 leading-cozy`}
            aria-label={titleOf(policy.id)}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
          />
          <p className={`${mute} font-en`}>{text.updated(policy.updated.replace(/-/g, "/"))}</p>
        </div>
      </Panel>
      <SaveBar
        dirty={dirty}
        onDiscard={reset}
        onSave={() => {
          office.update("policies", (list) =>
            list.map((item) =>
              item.id === policy.id ? { ...item, body: draft, updated: ymd(new Date()) } : item,
            ),
          );
          toast(settingsPage.saved);
        }}
      />
    </>
  );
}
