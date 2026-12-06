import { mailSample, mailSeeds } from "../../content/office/settings";
import { useOffice } from "../../store/office/OfficeContext";
import type { MailTemplate } from "../../store/office/types";

const PLACEHOLDER = /\{\{(\w+)\}\}/g;

export const fillSample = (value: string) =>
  value.replace(PLACEHOLDER, (match, key: string) => mailSample[key] ?? match);

export const placeholdersOf = (value: string) => [
  ...new Set([...value.matchAll(PLACEHOLDER)].map((match) => match[1])),
];

export const seedOf = (id: string) => mailSeeds.find((seed) => seed.id === id);

export function useMails() {
  const office = useOffice();
  const save = (id: string, changes: Partial<MailTemplate>) =>
    office.update("mails", (list) =>
      list.map((item) => (item.id === id ? { ...item, ...changes } : item)),
    );
  return {
    ready: office.data !== null,
    mails: office.data?.mails ?? [],
    save,
  };
}
