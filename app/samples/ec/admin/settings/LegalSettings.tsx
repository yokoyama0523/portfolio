import { legalFields, settingsPage } from "../../content/office/settings";
import { useOffice } from "../../store/office/OfficeContext";
import { useToast } from "../../ui/ToastContext";
import { Field, Lead, Panel, SaveBar, useDraft } from "../kit";
import { control, quiet } from "../ui";

const text = settingsPage.legal;

export function LegalSettings() {
  const office = useOffice();
  const toast = useToast();
  const { draft, set, setDraft, dirty, reset } = useDraft(office.data?.legal ?? {});
  const profile = office.data?.profile ?? {};
  const fill = () => {
    setDraft((current) => ({
      ...current,
      seller: profile.company ?? current.seller,
      manager: profile.representative ?? current.manager,
      address: `〒${profile.zip} ${profile.address}`,
      tel: `${profile.tel}（受付 ${profile.hours}）`,
      email: profile.email ?? current.email,
    }));
    toast(text.filled);
  };
  return (
    <>
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <Lead>{text.lead}</Lead>
        <button type="button" className={quiet} onClick={fill}>
          {text.fromStore}
        </button>
      </div>
      <div className="grid grid-cols-two items-start gap-4 max-md:grid-cols-one">
        <Panel>
          <div className="grid grid-cols-one gap-4">
            {legalFields.map((field) => (
              <Field key={field.id} label={field.label}>
                {field.rows > 1 ? (
                  <textarea
                    className={`${control} h-auto py-2 leading-relaxed`}
                    rows={field.rows + 1}
                    value={draft[field.id] ?? ""}
                    onChange={(event) => set(field.id, event.target.value)}
                  />
                ) : (
                  <input
                    className={control}
                    value={draft[field.id] ?? ""}
                    onChange={(event) => set(field.id, event.target.value)}
                  />
                )}
              </Field>
            ))}
          </div>
        </Panel>
        <Panel title={text.preview} className="sticky top-24 max-md:static">
          <h3 className="mb-4 text-14 font-medium">{text.previewTitle}</h3>
          <dl className="grid text-12">
            {legalFields.map((field) => (
              <div
                key={field.id}
                className="grid grid-cols-detail gap-3 border-t border-line py-2.5"
              >
                <dt className="text-mute">{field.label}</dt>
                <dd className="leading-relaxed whitespace-pre-wrap">{draft[field.id]}</dd>
              </div>
            ))}
          </dl>
        </Panel>
      </div>
      <SaveBar
        dirty={dirty}
        onDiscard={reset}
        onSave={() => {
          office.update("legal", () => draft);
          toast(settingsPage.saved);
        }}
      />
    </>
  );
}
