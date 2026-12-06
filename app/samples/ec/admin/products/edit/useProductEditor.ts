import { useState } from "react";
import { categories } from "../../../content/catalog";
import { ymd } from "../../../lib/dates";
import { useOffice } from "../../../store/office/OfficeContext";
import type { ProductMeta } from "../../../store/office/types";
import { useDraft } from "../../useDraft";

const blank = (category: string): ProductMeta => ({
  name: "",
  price: 0,
  category,
  description: "",
  material: "",
  madeIn: "",
  care: "",
  status: "draft",
  code: "",
  cost: 0,
  tags: [],
  seoTitle: "",
  seoDescription: "",
  updated: "",
});

const parseTags = (value: string) =>
  value
    .split(/[,、]/)
    .map((tag) => tag.trim())
    .filter(Boolean);

export function useProductEditor(id: string) {
  const office = useOffice();
  const saved = id ? office.data?.products[id] : undefined;
  const [fresh] = useState(() => blank(categories[0].id));
  const source = saved ?? fresh;
  const { draft, set, dirty, reset } = useDraft(source);
  const [missing, setMissing] = useState(false);
  const [tagText, setTagText] = useState(source.tags.join(", "));

  const setTags = (value: string) => {
    setTagText(value);
    set("tags", parseTags(value));
  };

  const setName = (value: string) => {
    setMissing(false);
    set("name", value);
  };

  const save = () => {
    if (!draft.name.trim()) {
      setMissing(true);
      return null;
    }
    const key = id || `new-${Date.now().toString(36)}`;
    const next = { ...draft, name: draft.name.trim(), updated: ymd(new Date()) };
    office.update("products", (list) => ({ ...list, [key]: next }));
    return key;
  };

  const discard = () => {
    reset();
    setTagText(source.tags.join(", "));
  };

  return {
    id,
    isNew: !id,
    found: !id || Boolean(saved),
    draft,
    set,
    setName,
    dirty,
    missing,
    tagText,
    setTags,
    save,
    discard,
    categories: office.data?.categories ?? categories,
  };
}

export type ProductEditor = ReturnType<typeof useProductEditor>;
