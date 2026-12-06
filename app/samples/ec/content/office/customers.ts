export const rankSeeds = [
  { id: "member", name: "メンバー", threshold: 0, perks: "新作とイベントのご案内" },
  {
    id: "silver",
    name: "シルバー",
    threshold: 500000,
    perks: "お誕生月のご優待、プライベートセールへのご招待",
  },
  {
    id: "gold",
    name: "ゴールド",
    threshold: 1500000,
    perks: "新作の先行のご案内、お直しの無償対応",
  },
  {
    id: "black",
    name: "ブラック",
    threshold: 3000000,
    perks: "担当スタッフ、サロンでのご試着の予約",
  },
];

export const noteTags = ["担当あり", "サイズ34", "サイズ40", "ギフト利用", "要確認", "取り置き中"];

export const noteSeeds: Record<string, { memo: string; tags: string[] }> = {
  "reiko.takahashi@example.jp": {
    memo: "ツイードを好まれる。新作のジャケットは入荷前にご連絡のこと。担当 小松",
    tags: ["担当あり", "サイズ36"],
  },
  "miwa.nakamura@example.com": {
    memo: "ギフトでのご利用が多い。納品書は同封しない。",
    tags: ["ギフト利用"],
  },
  "haruka.y@example.com": {
    memo: "京都在住。電話でのご注文を好まれる（平日の夕方）。",
    tags: ["担当あり"],
  },
};

export const inquiryTopics = [
  { id: "size", label: "サイズ・商品" },
  { id: "stock", label: "在庫・入荷" },
  { id: "delivery", label: "配送" },
  { id: "return", label: "返品・交換" },
  { id: "payment", label: "お支払い" },
  { id: "other", label: "そのほか" },
];

export const inquirySeeds = [
  {
    hours: 2,
    topic: "size",
    status: "open",
    assignee: "",
    subject: "テーラードジャケットのサイズについて",
    order: false,
    messages: [
      {
        from: "customer",
        body: "身長163cmで、ふだんは36を着ています。肩幅が広めなのですが、36と38のどちらがよいでしょうか。袖の長さも気になります。",
      },
    ],
  },
  {
    hours: 6,
    topic: "delivery",
    status: "open",
    assignee: "",
    subject: "お届け日を変えたい",
    order: true,
    messages: [
      {
        from: "customer",
        body: "先日注文したものを、来週の土曜日の午前中に届けていただくことはできますか。平日は不在にしております。",
      },
    ],
  },
  {
    hours: 20,
    topic: "stock",
    status: "pending",
    assignee: "小松 由香",
    subject: "ツイードコートのサイズ40の入荷予定",
    order: false,
    messages: [
      {
        from: "customer",
        body: "ローエッジのツイードコートのサイズ40は、再入荷の予定がありますか。",
      },
      {
        from: "staff",
        body: "お問い合わせありがとうございます。サイズ40は1月中旬に入荷を予定しております。再入荷のお知らせにご登録いただくと、入荷した日にメールでお知らせいたします。",
      },
      {
        from: "customer",
        body: "ありがとうございます。登録しました。入荷したら取り置きをお願いできますか。",
      },
    ],
  },
  {
    hours: 30,
    topic: "return",
    status: "pending",
    assignee: "小松 由香",
    subject: "カーディガンを交換したい",
    order: true,
    messages: [
      {
        from: "customer",
        body: "届いたカーディガンが少し大きかったので、34に交換していただけますか。タグは付けたままです。",
      },
      {
        from: "staff",
        body: "ご連絡ありがとうございます。34への交換を承りました。返送用の伝票をメールでお送りしましたので、ご都合のよい日にお送りください。",
      },
    ],
  },
  {
    hours: 52,
    topic: "payment",
    status: "closed",
    assignee: "高木 俊介",
    subject: "コンビニ払いの番号がわからない",
    order: true,
    messages: [
      {
        from: "customer",
        body: "コンビニで払うための番号が書かれたメールが見当たりません。",
      },
      {
        from: "staff",
        body: "ご不便をおかけしました。お支払い番号のメールをあらためてお送りしました。迷惑メールのフォルダもご確認ください。",
      },
      { from: "customer", body: "届きました。ありがとうございました。" },
    ],
  },
  {
    hours: 75,
    topic: "size",
    status: "closed",
    assignee: "小松 由香",
    subject: "パンプスの幅について",
    order: false,
    messages: [
      { from: "customer", body: "スリングバックのパンプスは、幅が広めの足でも履けますか。" },
      {
        from: "staff",
        body: "幅はやや細めのつくりです。ふだんより0.5サイズ大きめをおすすめしております。サロンでご試着いただくこともできます。",
      },
    ],
  },
  {
    hours: 120,
    topic: "other",
    status: "closed",
    assignee: "高木 俊介",
    subject: "領収書の発行について",
    order: true,
    messages: [
      { from: "customer", body: "会社名で領収書をいただくことはできますか。" },
      {
        from: "staff",
        body: "承りました。宛名を会社名にした領収書をPDFでお送りいたしました。",
      },
    ],
  },
  {
    hours: 170,
    topic: "delivery",
    status: "closed",
    assignee: "高木 俊介",
    subject: "海外への発送",
    order: false,
    messages: [
      { from: "customer", body: "シンガポールに住んでいます。海外への発送はできますか。" },
      {
        from: "staff",
        body: "申し訳ございません。現在は日本国内へのお届けのみ承っております。",
      },
    ],
  },
] as const;

export const customersPage = {
  list: {
    tabs: [
      { id: "", label: "すべて" },
      { id: "buyers", label: "購入あり" },
      { id: "subscribed", label: "メール購読" },
      { id: "guests", label: "ゲスト購入" },
    ],
    rank: "ランク",
    guest: "ゲスト",
  },
  detail: {
    back: "顧客一覧",
    notFound: "このお客さまは見つかりませんでした。",
    since: (date: string) => `${date} に会員登録`,
    guestSince: (date: string) => `${date} に初めてのご注文（ゲスト）`,
    stats: {
      total: "累計のご購入",
      orders: "ご注文",
      average: "平均のご注文額",
      last: "最後のご注文",
    },
    times: (count: number) => `${count}回`,
    none: "—",
    orders: "注文の履歴",
    noOrders: "まだご注文はありません。",
    contact: "連絡先",
    email: "メールアドレス",
    tel: "電話番号",
    news: "メールマガジン",
    newsOn: "購読中",
    newsOff: "購読していない",
    addresses: "お届け先",
    main: "いつもの届け先",
    noAddress: "お届け先は登録されていません。",
    rank: "ランク",
    toNext: (rank: string, amount: string) => `あと ${amount} で${rank}`,
    top: "いちばん上のランクです",
    memo: "社内メモ",
    memoPlaceholder: "接客で気をつけること、好みなど",
    tags: "タグ",
    save: "保存する",
    saved: "メモを保存しました",
    inquiries: "お問い合わせ",
    noInquiries: "お問い合わせはありません。",
    returns: "返品・交換",
    newOrder: "このお客さまの注文を登録",
    mail: "メールを送る",
  },
  ranks: {
    lead: "直近1年のご購入額で、ランクが決まります。ランクごとのご案内や特典は、ここで決めます。",
    columns: {
      name: "ランク",
      threshold: "条件（年間のご購入額）",
      perks: "特典",
      members: "人数",
    },
    from: (amount: string) => `${amount}以上`,
    anyone: "会員登録で",
    people: (count: number) => `${count}人`,
    share: "ランクの分布（購入のある会員）",
    save: "保存する",
    saved: "ランクを保存しました",
    unsaved: "保存していない変更があります",
    discard: "変更を取り消す",
  },
  inquiries: {
    lead: "お問い合わせフォームとメールで届いた内容です。返信はお客さまにメールで送られます。",
    tabs: [
      { id: "open", label: "未対応" },
      { id: "pending", label: "対応中" },
      { id: "closed", label: "完了" },
      { id: "", label: "すべて" },
    ],
    status: { open: "未対応", pending: "対応中", closed: "完了" },
    assignee: "担当",
    unassigned: "担当なし",
    order: "関係する注文",
    customer: "お客さま",
    reply: "返信を書く",
    replyPlaceholder: "お客さまへの返信",
    send: "返信する",
    sent: "返信を送りました",
    close: "完了にする",
    closed: "完了にしました",
    reopen: "対応中に戻す",
    pick: "左の一覧からお問い合わせを選んでください。",
    empty: "このタブのお問い合わせはありません。",
    templates: "定型文",
    templateList: [
      {
        label: "お礼",
        body: "お問い合わせいただき、ありがとうございます。",
      },
      {
        label: "サイズのご相談",
        body: "サイズは商品ページの「サイズとお手入れ」に、実寸を載せております。お手持ちの服と比べていただくと、選びやすくなります。",
      },
      {
        label: "締めのあいさつ",
        body: "ほかにもご不明な点がございましたら、お気軽にお知らせください。",
      },
    ],
    staffName: "小松 由香",
  },
};
