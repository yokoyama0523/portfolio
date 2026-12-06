export const adminViews = [
  {
    id: "day",
    label: "アポイント表",
    icon: "calendar",
    description: "1日の予約を診療台ごとに並べます。空いた枠を押すと予約を入れられます。",
  },
  {
    id: "list",
    label: "予約一覧",
    icon: "list",
    description: "期間・状態・受付で絞り込み、名前や電話番号で探せます。",
  },
  {
    id: "news",
    label: "お知らせ",
    icon: "news",
    description: "医院のページのお知らせを書き、公開日を決めます。",
  },
  {
    id: "settings",
    label: "設定",
    icon: "settings",
    description: "診療時間と予約の枠を決めます。WEB予約と医院のページに反映します。",
  },
] as const;

export type AdminViewId = (typeof adminViews)[number]["id"];
export type AdminIcon = (typeof adminViews)[number]["icon"];
