export const postCategories = ["お知らせ", "新作", "イベント", "配送"];

export const postSeeds = [
  {
    title: "年末年始の出荷についてのお知らせ",
    category: "配送",
    days: 4,
    status: "scheduled",
    body: "12月29日（火）から1月4日（月）まで、出荷をお休みします。\nこの期間にいただいたご注文は、1月5日（火）から順にお送りします。",
  },
  {
    title: "ホリデーギフトのご案内",
    category: "新作",
    days: -9,
    status: "published",
    body: "パールのイヤリングと、キルティングのカードケースを、ギフトのボックスでお届けします。\nメッセージカードも添えられます。",
  },
  {
    title: "南青山サロンでのご試着予約を承っています",
    category: "イベント",
    days: -21,
    status: "published",
    body: "WINTER 2026 のコートとジャケットを、南青山のサロンでご試着いただけます。\nご予約はお問い合わせフォームから承ります。",
  },
  {
    title: "WINTER 2026 コレクションを公開しました",
    category: "新作",
    days: -41,
    status: "published",
    body: "ツイードとカシミヤを中心に、冬のコレクションを公開しました。",
  },
  {
    title: "配送料金の改定について",
    category: "配送",
    days: -95,
    status: "published",
    body: "配送会社の料金の改定にあわせ、送料をお届け先の地域ごとの料金にあらためました。\n税込11万円以上のご注文は、これまでどおり送料無料です（沖縄・離島を除く）。",
  },
  {
    title: "サロンの営業時間の変更",
    category: "お知らせ",
    days: 0,
    status: "draft",
    body: "",
  },
] as const;

export const pageSeeds = [
  {
    title: "WINTER 2026 ルックブック",
    slug: "lookbook-winter-2026",
    days: -41,
    status: "published",
    description: "ツイードとカシミヤで組む、冬の12のスタイル。",
    body: "黒とエクリュだけで組んだ、冬のスタイルです。\nコートの縁を飾らずに残したツイード、肩を張ったジャケット、細いゲージのカシミヤ。",
  },
  {
    title: "ホリデーギフトガイド",
    slug: "holiday-gift-guide",
    days: -10,
    status: "published",
    description: "10万円までで選ぶ、贈りもののための小物。",
    body: "パールのイヤリング、キルティングのカードケース、サングラス。\nどれもギフトのボックスでお届けします。",
  },
  {
    title: "カシミヤのお手入れ",
    slug: "cashmere-care",
    days: -120,
    status: "published",
    description: "長く着るための、休ませ方とブラシのかけ方。",
    body: "着たあとは一日休ませて、形を戻します。\n毛玉は、引っぱらずにブラシで整えます。",
  },
  {
    title: "SPRING 2027 プレビュー",
    slug: "spring-2027-preview",
    days: 0,
    status: "draft",
    description: "",
    body: "",
  },
] as const;

export const cmsPage = {
  status: { published: "公開中", scheduled: "予約", draft: "下書き" },
  posts: {
    lead: "ストアのお知らせ欄に載せる記事です。公開日を先にすると、その日に自動で公開されます。",
    create: "お知らせを書く",
    columns: { title: "タイトル", category: "種類", at: "公開日", status: "状態" },
    empty: "お知らせはありません。",
  },
  pages: {
    lead: "コレクションやギフトの特集ページです。URLはストアのアドレスの後ろに付きます。",
    create: "ページを作成",
    columns: { title: "タイトル", slug: "URL", updated: "更新日", status: "状態" },
    url: (slug: string) => `/pages/${slug}`,
    empty: "ページはありません。",
  },
  editor: {
    newPost: "お知らせを書く",
    editPost: "お知らせを編集",
    newPage: "ページを作成",
    editPage: "ページを編集",
    title: "タイトル",
    category: "種類",
    body: "本文",
    slug: "URL",
    slugHint: "半角英数字とハイフン",
    description: "説明文（検索結果やSNSに出ます）",
    status: "公開",
    date: "公開日",
    save: "保存する",
    saved: "保存しました",
    remove: "削除する",
    removeConfirm: "削除します。よろしいですか？",
    removed: "削除しました",
    needTitle: "タイトルを入れてください",
    cancel: "やめる",
    statusNote: {
      published: "公開日からストアに表示されます。",
      scheduled: "公開日になると自動で表示されます。",
      draft: "ストアには表示されません。",
    },
  },
};
