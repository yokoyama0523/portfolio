export type OfficePage = { id: string; label: string; hidden?: boolean };

export type OfficeSection = { id: string; label: string; icon: string; pages: OfficePage[] };

export const officeSections: OfficeSection[] = [
  { id: "", label: "ホーム", icon: "home", pages: [{ id: "", label: "ホーム" }] },
  {
    id: "orders",
    label: "注文",
    icon: "orders",
    pages: [
      { id: "", label: "注文一覧" },
      { id: "shipping", label: "出荷" },
      { id: "returns", label: "返品・交換" },
      { id: "abandoned", label: "かご落ち" },
      { id: "new", label: "注文の登録" },
      { id: "detail", label: "注文の詳細", hidden: true },
    ],
  },
  {
    id: "products",
    label: "商品",
    icon: "products",
    pages: [
      { id: "", label: "商品一覧" },
      { id: "stock", label: "在庫" },
      { id: "categories", label: "カテゴリー" },
      { id: "restock", label: "再入荷のお知らせ" },
      { id: "edit", label: "商品の編集", hidden: true },
    ],
  },
  {
    id: "customers",
    label: "顧客",
    icon: "customers",
    pages: [
      { id: "", label: "顧客一覧" },
      { id: "inquiries", label: "お問い合わせ" },
      { id: "ranks", label: "会員ランク" },
      { id: "detail", label: "顧客の詳細", hidden: true },
    ],
  },
  {
    id: "marketing",
    label: "販促",
    icon: "marketing",
    pages: [
      { id: "", label: "メールマガジン" },
      { id: "segments", label: "セグメント" },
      { id: "coupons", label: "クーポン" },
    ],
  },
  {
    id: "content",
    label: "コンテンツ",
    icon: "content",
    pages: [
      { id: "", label: "お知らせ" },
      { id: "pages", label: "特集ページ" },
    ],
  },
  {
    id: "reports",
    label: "分析",
    icon: "reports",
    pages: [
      { id: "", label: "売上" },
      { id: "products", label: "商品" },
      { id: "customers", label: "顧客" },
      { id: "access", label: "アクセス" },
    ],
  },
  {
    id: "settings",
    label: "設定",
    icon: "settings",
    pages: [
      { id: "", label: "ストアの情報" },
      { id: "legal", label: "特定商取引法の表記" },
      { id: "shipping", label: "配送と送料" },
      { id: "payments", label: "お支払い" },
      { id: "tax", label: "税" },
      { id: "mail", label: "メール" },
      { id: "staff", label: "スタッフと権限" },
      { id: "policies", label: "規約とポリシー" },
      { id: "data", label: "デモのデータ" },
    ],
  },
];

export const officeShell = {
  navLabel: "管理メニュー",
  pagesLabel: (section: string) => `${section}のメニュー`,
  breadcrumb: "現在の場所",
  search: "注文番号・お客さま・商品を探す",
  searchGroups: { orders: "注文", customers: "お客さま", products: "商品" },
  searchEmpty: "見つかりませんでした。",
  searchMore: "Enter で注文一覧を検索",
};

export const officeCommon = {
  save: "保存する",
  saved: "保存しました",
  cancel: "やめる",
  close: "閉じる",
  edit: "編集",
  remove: "削除",
  back: "戻る",
  search: "検索",
  none: "—",
  yen: "円",
  day: "日",
  people: "人",
  unsaved: "保存していない変更があります",
  discard: "変更を取り消す",
  prev: "前のページ",
  next: "次のページ",
  range: (from: number, to: number, total: number) => `${total}件中 ${from}〜${to}件`,
  on: "オン",
  off: "オフ",
};
