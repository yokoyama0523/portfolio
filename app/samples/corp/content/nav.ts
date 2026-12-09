import { paths } from "./paths";

export const nav = {
  label: "サイト内のページ",
  home: { label: "トップ", to: paths.home },
  items: [
    { label: "私たちについて", to: paths.about },
    { label: "技術", to: paths.technology },
    { label: "実績", to: paths.works },
    { label: "会社概要", to: paths.company },
    { label: "お知らせ", to: paths.news },
  ],
  quote: { label: "見積もりを依頼する", short: "見積もり依頼", to: paths.quote },
  visit: { label: "工場見学を申し込む", to: paths.visit },
  menu: {
    open: "メニューを開く",
    close: "閉じる",
    title: "メニュー",
    description: "サイト内のページへ移動します。",
  },
  breadcrumb: "現在の位置",
  missing: {
    title: "ページが見つかりません",
    body: "お探しのページは、移動したか削除された可能性があります。",
    back: "トップへ戻る",
  },
  footer: { pages: "ページ", contact: "お問い合わせ" },
};
