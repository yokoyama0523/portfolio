import { shop } from "./catalog";

export const listPage = {
  meta: { title: `商品一覧｜${shop.name}`, slug: "list/" },
  titles: {
    search: (q: string) => `Results for “${q}”`,
    isNew: "New Arrivals",
    all: "All Products",
  },
  leads: { isNew: "WINTER 2026 コレクションから、新しく届いたアイテムです。" },
  filterLabel: "絞り込み",
  close: "閉じる",
  headings: {
    category: "Category",
    color: "Colour",
    size: "Size",
    price: "Price",
    stock: "Availability",
  },
  allCategories: "すべて",
  inStock: "在庫ありのみ",
  clear: "絞り込みをすべて外す",
  apply: "この条件で見る",
  count: "Items",
  open: "絞り込み",
  sortLabel: "並べ替え",
  sorts: [
    { value: "rec", label: "おすすめ順" },
    { value: "new", label: "新作順" },
    { value: "rank", label: "人気順" },
    { value: "asc", label: "価格が安い順" },
    { value: "desc", label: "価格が高い順" },
  ],
  prices: [
    { value: "", label: "すべて" },
    { value: "0-100000", label: "〜100,000円" },
    { value: "100000-300000", label: "100,000〜300,000円" },
    { value: "300000-600000", label: "300,000〜600,000円" },
    { value: "600000-", label: "600,000円〜" },
  ],
  chips: {
    size: (s: string) => `サイズ ${s}`,
    inStock: "在庫あり",
    search: (q: string) => `検索: ${q}`,
  },
  empty: ["条件に合う商品がありません。", "絞り込みを減らしてみてください。"],
  pagesLabel: "ページ",
  desktopQuery: "(min-width: 901px)",
};
