import { profileFields, settingsPage } from "../../content/office/settings";
import { useOffice } from "../../store/office/OfficeContext";
import { useToast } from "../../ui/ToastContext";
import { Field, SaveBar, useDraft } from "../kit";
import { control } from "../ui";
import { Section } from "./parts";

const text = settingsPage.store;
const groups = [
  {
    title: text.sections.basics,
    ids: ["storeName", "company", "representative", "zip", "address"],
  },
  { title: text.sections.contact, ids: ["tel", "email", "hours"] },
  { title: text.sections.salon, ids: ["salon", "salonHours"] },
];

export function StoreSettings() {
  const office = useOffice();
  const toast = useToast();
  const { draft, set, dirty, reset } = useDraft(office.data?.profile ?? {});
  return (
    <>
      <div className="max-w-auth">
        {groups.map((group, index) => (
          <Section key={group.title} title={group.title} lead={index === 0 ? text.lead : undefined}>
            <div className="grid grid-cols-two gap-4 max-md:grid-cols-one">
              {profileFields
                .filter((field) => group.ids.includes(field.id))
                .map((field) => (
                  <Field
                    key={field.id}
                    label={field.label}
                    className={
                      field.id === "address" || field.id === "salon" || field.id === "hours"
                        ? "col-span-full"
                        : ""
                    }
                  >
                    <input
                      className={`${control} ${field.id === "email" || field.id === "tel" || field.id === "zip" ? "font-en" : ""}`}
                      value={draft[field.id] ?? ""}
                      onChange={(event) => set(field.id, event.target.value)}
                    />
                  </Field>
                ))}
            </div>
          </Section>
        ))}
      </div>
      <SaveBar
        dirty={dirty}
        onDiscard={reset}
        onSave={() => {
          office.update("profile", () => draft);
          toast(settingsPage.saved);
        }}
      />
    </>
  );
}
