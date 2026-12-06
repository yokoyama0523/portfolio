import { useState } from "react";
import { noteTags } from "../../content/office/customers";
import { useOffice } from "../../store/office/OfficeContext";

export function useNotes(email: string) {
  const office = useOffice();
  const saved = office.data?.notes[email] ?? { memo: "", tags: [] };
  const [memo, setMemo] = useState(saved.memo);
  const [tags, setTags] = useState(saved.tags);
  return {
    memo,
    setMemo,
    tags,
    setTags,
    options: [...new Set([...noteTags, ...saved.tags])],
    dirty: memo !== saved.memo || tags.join() !== saved.tags.join(),
    save: () => office.update("notes", (notes) => ({ ...notes, [email]: { memo, tags } })),
  };
}
