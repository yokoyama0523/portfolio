import type { CouponKind } from "../../store/types";

export const segmentRules = [
  {
    id: "all",
    name: "メールマガジン購読者",
    rule: "メールマガジンの受け取りを選んだ会員",
  },
  {
    id: "vip",
    name: "累計100万円以上",
    rule: "これまでのご購入額が100万円以上の会員",
  },
  {
    id: "recent",
    name: "90日以内に購入",
    rule: "最後のご購入から90日以内の会員",
  },
  {
    id: "repeat",
    name: "2回以上購入",
    rule: "キャンセルを除いて2回以上ご購入の会員",
  },
  {
    id: "dormant",
    name: "購入のない会員",
    rule: "会員登録のあと、まだご購入のない会員",
  },
  {
    id: "newcomer",
    name: "登録から30日以内",
    rule: "会員登録から30日以内の会員",
  },
  {
    id: "kanto",
    name: "関東にお住まい",
    rule: "お届け先の都道府県が関東の会員",
  },
  {
    id: "bags",
    name: "バッグを購入",
    rule: "バッグをご購入いただいたことのある会員",
  },
] as const;

export type SegmentId = (typeof segmentRules)[number]["id"];

export const newsletterSeeds: {
  subject: string;
  segment: SegmentId;
  days: number;
  status: "sent" | "scheduled" | "draft";
  open: number;
  click: number;
  sales: number;
  body: string;
}[] = [
  {
    subject: "WINTER 2026 コレクションのご案内",
    segment: "all",
    days: -41,
    status: "sent",
    open: 0.46,
    click: 0.092,
    sales: 1716000,
    body: "WINTER 2026 のコレクションを公開しました。\nツイードのコートと、カシミヤのカーディガンを中心に、冬の装いをご覧ください。\n\n{{shop_url}}",
  },
  {
    subject: "冬のプライベートセールのご招待",
    segment: "repeat",
    days: -18,
    status: "sent",
    open: 0.63,
    click: 0.21,
    sales: 3168000,
    body: "{{name}} さま\n\n日ごろのご愛顧に感謝して、会員さま限定のプライベートセールにご招待いたします。\n期間中、ご招待コード PRIVATE2611 で全品20%オフになります。\n\n期間：11月19日（木）〜11月22日（日）",
  },
  {
    subject: "ホリデーギフトのご提案",
    segment: "all",
    days: -9,
    status: "sent",
    open: 0.41,
    click: 0.074,
    sales: 682000,
    body: "大切な方への贈りものに、パールのイヤリングやカードケースはいかがでしょう。\n黒のボックスにアイボリーのリボンをかけてお届けします。",
  },
  {
    subject: "カシミヤを長く着るためのお手入れ",
    segment: "recent",
    days: -3,
    status: "sent",
    open: 0.52,
    click: 0.11,
    sales: 0,
    body: "カシミヤは、着たあとに一日休ませると形が戻ります。\nブラシのかけ方と、しまい方をご案内します。",
  },
  {
    subject: "新作のキルティングバッグを先行してご案内します",
    segment: "vip",
    days: 2,
    status: "scheduled",
    open: 0,
    click: 0,
    sales: 0,
    body: "{{name}} さま\n\n12月中旬に公開する新作のバッグを、ひと足早くご案内いたします。\nご希望の方には、公開前にお取り置きを承ります。",
  },
  {
    subject: "年末年始の営業と配送について",
    segment: "all",
    days: 0,
    status: "draft",
    open: 0,
    click: 0,
    sales: 0,
    body: "12月29日から1月4日まで、出荷をお休みします。\nこの期間のご注文は、1月5日から順にお送りします。",
  },
];

export const couponSeeds: {
  code: string;
  name: string;
  kind: CouponKind;
  value: number;
  minimum: number;
  target: string;
  from: number;
  to: number;
  limit: number;
  once: boolean;
  members: boolean;
  active: boolean;
}[] = [
  {
    code: "PRIVATE2611",
    name: "冬のプライベートセール（会員さまご招待）",
    kind: "percent",
    value: 20,
    minimum: 0,
    target: "",
    from: -17,
    to: -14,
    limit: 0,
    once: true,
    members: true,
    active: true,
  },
  {
    code: "HOLIDAY2612",
    name: "ホリデーギフト アクセサリー10%",
    kind: "percent",
    value: 10,
    minimum: 0,
    target: "acc",
    from: 5,
    to: 20,
    limit: 300,
    once: true,
    members: false,
    active: true,
  },
  {
    code: "BIRTHDAY",
    name: "お誕生月のお客さま",
    kind: "percent",
    value: 10,
    minimum: 0,
    target: "",
    from: -400,
    to: 390,
    limit: 0,
    once: true,
    members: true,
    active: true,
  },
  {
    code: "WELCOME",
    name: "はじめてのご購入 送料無料",
    kind: "shipping",
    value: 0,
    minimum: 0,
    target: "",
    from: -400,
    to: 390,
    limit: 0,
    once: true,
    members: true,
    active: true,
  },
  {
    code: "REFERRAL20K",
    name: "スタッフからのご紹介",
    kind: "yen",
    value: 20000,
    minimum: 200000,
    target: "",
    from: -200,
    to: -30,
    limit: 50,
    once: true,
    members: true,
    active: false,
  },
];

export const marketingPage = {
  back: "メールマガジン",
  cancel: "やめる",
  newsletters: {
    lead: "会員さまに送るメールです。配信先はセグメントから選びます。",
    create: "メールを作成",
    stats: {
      subscribers: "購読者",
      open: "開封率（直近3通）",
      sales: "メール経由の売上（30日）",
    },
    tabs: [
      { id: "", label: "すべて" },
      { id: "sent", label: "配信済み" },
      { id: "scheduled", label: "予約" },
      { id: "draft", label: "下書き" },
    ],
    status: { sent: "配信済み", scheduled: "予約", draft: "下書き" },
    columns: {
      subject: "件名",
      segment: "配信先",
      at: "配信日時",
      recipients: "配信数",
      open: "開封率",
      click: "クリック率",
      sales: "売上",
      status: "状態",
    },
    people: (count: number) => `${count.toLocaleString("ja-JP")}人`,
    none: "—",
    empty: "メールはまだありません。",
    editor: {
      newTitle: "メールを作成",
      editTitle: "メールを編集",
      subject: "件名",
      segment: "配信先",
      reach: (count: number) => `いまの条件で ${count.toLocaleString("ja-JP")}人に届きます`,
      body: "本文",
      bodyHint: "{{name}} はお客さまのお名前に、{{shop_url}} はストアのURLに置きかわります。",
      when: "配信のタイミング",
      now: "すぐに配信する",
      later: "日時を指定する",
      date: "配信日",
      time: "配信時刻",
      preview: "プレビュー",
      from: "ASAGI <news@asagi.example>",
      brand: "ASAGI",
      previewName: "佐藤 あおい",
      draft: "下書きに保存",
      schedule: "予約する",
      send: "配信する",
      remove: "削除する",
      removeConfirm: "このメールを削除します。よろしいですか？",
      saved: "下書きに保存しました",
      scheduled: "配信を予約しました",
      sent: (count: number) => `${count.toLocaleString("ja-JP")}人に配信しました`,
      removed: "メールを削除しました",
      needSubject: "件名を入力してください",
      notFound: "このメールは見つかりませんでした。",
    },
    times: ["08:00", "10:00", "12:00", "18:00", "20:00"],
  },
  segments: {
    lead: "条件に合う会員を自動で集めます。人数は今の顧客データから数えています。",
    columns: { name: "セグメント", rule: "条件", count: "人数", share: "会員に占める割合" },
    send: "メールを作る",
    csv: "CSVを書き出す",
    csvName: (id: string) => `segment-${id}.csv`,
    csvHead: ["氏名", "フリガナ", "メールアドレス", "登録日", "購読"],
    subscribed: { yes: "購読中", no: "未購読" },
    people: (count: number) => `${count.toLocaleString("ja-JP")}人`,
    total: (count: number) => `会員は全部で ${count.toLocaleString("ja-JP")}人です。`,
  },
  coupons: {
    lead: "コードを入力すると、ご注文の手続きで割引されます。",
    create: "クーポンを作成",
    tabs: [
      { id: "", label: "すべて" },
      { id: "live", label: "有効" },
      { id: "soon", label: "予定" },
      { id: "ended", label: "終了" },
      { id: "off", label: "停止中" },
    ],
    status: { live: "有効", soon: "予定", ended: "終了", off: "停止中" },
    columns: {
      code: "コード",
      name: "内容",
      rule: "条件",
      period: "期間",
      used: "利用",
      discount: "割引額",
      status: "状態",
    },
    kinds: [
      { id: "percent", label: "割合（%）" },
      { id: "yen", label: "金額（円）" },
      { id: "shipping", label: "送料無料" },
    ],
    effect: {
      percent: (value: number) => `${value}%オフ`,
      yen: (value: string) => `${value}引き`,
      shipping: "送料無料",
    },
    rules: {
      minimum: (amount: string) => `${amount}以上`,
      target: (category: string) => `${category}のみ`,
      members: "会員のみ",
      once: "お一人さま1回",
      limit: (count: number) => `先着${count}回`,
      none: "条件なし",
    },
    period: (from: string, to: string) => `${from}〜${to}`,
    used: (count: number, limit: number) => (limit ? `${count}回（上限${limit}回）` : `${count}回`),
    empty: "条件に合うクーポンはありません。",
    editor: {
      newTitle: "クーポンを作成",
      editTitle: "クーポンを編集",
      code: "コード",
      codeHint: "半角英数字。お客さまが入力します。",
      name: "管理用の名前",
      kind: "割引の種類",
      value: "割引",
      minimum: "ご利用の条件（小計）",
      target: "対象のカテゴリー",
      allCategories: "すべての商品",
      starts: "開始日",
      ends: "終了日",
      limit: "利用回数の上限",
      limitHint: "0 にすると上限なし",
      once: "お一人さま1回まで",
      members: "会員のみ使える",
      active: "このクーポンを使えるようにする",
      save: "保存する",
      saved: "クーポンを保存しました",
      taken: "このコードはすでに使われています",
      needCode: "コードを入力してください",
      orders: "このクーポンを使った注文",
      noOrders: "まだ使われていません。",
    },
  },
};
