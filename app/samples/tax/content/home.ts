import { image } from "../assets";
import { office } from "./office";

export type TextPart = { text: string; strong?: boolean };

export const home = {
  meta: {
    title: `${office.name}｜名古屋・伏見`,
    description:
      "名古屋・伏見の税理士法人。月次の数字を、わかる言葉で。料金は目安を公開、初回の相談は無料です。",
  },
  nav: [
    { href: "#why", label: "選ばれる理由" },
    { href: "#svc", label: "サービス" },
    { href: "#price", label: "料金" },
    { href: "#flow", label: "相談の流れ" },
    { href: "#people", label: "税理士" },
  ],
  navLabel: "メニュー",
  consultLabel: "初回相談（無料）",
  hero: {
    label: "紹介",
    title: ["数字の話は、", "わかる言葉で。"],
    lead: "名古屋・伏見の税理士法人です。毎月の試算表に、担当が「今月はこういうことです」と一枚の言葉を添えます。料金は目安を公開し、初回のご相談は無料です。",
    facts: [
      { value: "420", unit: "社", label: "法人の月次を担当" },
      { value: "180", unit: "名", label: "個人事業主の月次を担当" },
    ],
  },
  sheet: {
    label: "月次レポートの例",
    title: "月次レポート　2026年10月",
    client: "株式会社〇〇様　担当：高橋",
    rows: [
      { term: "売上", value: "4,820,000", note: "前月比 +6.1%", trend: "up" },
      { term: "粗利", value: "1,930,000", note: "粗利率 40.0%" },
      { term: "現金残高", value: "12,400,000", note: "前月比 −1,150,000", trend: "dn" },
    ],
    sayLabel: "担当から",
    say: [
      { text: "売上は増えましたが、現金は減っています。" },
      { text: "仕入れの支払いが前倒しになったため", strong: true },
      {
        text: "で、11月には戻ります。心配いりません。年末の賞与の分は、11月中に一度お話ししましょう。",
      },
    ] satisfies TextPart[],
    foot: ["試算表・資金繰り表は別紙", office.name],
  },
  why: {
    id: "why",
    title: "「で、うちは大丈夫なんですか」に、答えられる事務所でありたい。",
    items: [
      {
        title: "返事は、翌営業日までに。",
        text: "メール・チャットでのご質問には、翌営業日までに返事をします。「忙しそうで聞けない」をなくすための、事務所の決まりです。",
      },
      {
        title: "毎月、数字を一枚のことばに。",
        text: "試算表のほかに、売上・粗利・現金の動きを一枚にまとめた月次レポートをお渡しし、30分の打ち合わせで説明します。",
      },
      {
        title: "料金は、先に全部。",
        text: "月額・決算・申告・年末調整。かかる料金は契約の前に一覧でお見せします。あとから増える項目は、事前に必ずご相談します。",
      },
    ],
  },
  services: {
    id: "svc",
    title: "できること",
    items: [
      {
        title: "月次の顧問",
        text: "記帳の確認、試算表、月次レポート、月1回の打ち合わせ。税務の相談はいつでも。",
        price: "月額 33,000円",
        note: "〜",
      },
      {
        title: "決算・申告",
        text: "法人税・消費税の申告書の作成と提出。決算の2か月前から、納税額の見込みをお伝えします。",
        price: "165,000円",
        note: "〜",
      },
      {
        title: "会社をつくる",
        text: "設立の手続き、融資の申請書、最初の資金繰り表まで。創業2年目までは月額を抑えた料金です。",
        price: "設立 55,000円",
        note: "＋実費",
      },
      {
        title: "相続・事業承継",
        text: "相続税の試算と申告。親から子へ会社を渡すときの株の評価と、何年かけて進めるかの計画。",
        price: "相談 無料",
        note: "／申告は別途",
      },
    ],
  },
  price: {
    id: "price",
    title: "月額の顧問料",
    lead: "年商と訪問の回数で決まります。すべて税込。決算料は月額の4か月分が目安です。",
    head: { sales: "年商", plans: ["訪問なし（オンライン）", "隔月訪問", "毎月訪問"] },
    rows: [
      {
        sales: "〜3,000万円",
        fees: [
          { monthly: "33,000円", closing: "決算 132,000円" },
          { monthly: "38,500円", closing: "決算 154,000円" },
          { monthly: "49,500円", closing: "決算 198,000円" },
        ],
      },
      {
        sales: "〜1億円",
        fees: [
          { monthly: "44,000円", closing: "決算 176,000円" },
          { monthly: "49,500円", closing: "決算 198,000円" },
          { monthly: "60,500円", closing: "決算 242,000円" },
        ],
      },
      {
        sales: "〜3億円",
        fees: [
          { monthly: "60,500円", closing: "決算 242,000円" },
          { monthly: "71,500円", closing: "決算 286,000円" },
          { monthly: "88,000円", closing: "決算 352,000円" },
        ],
      },
    ],
    custom: { sales: "3億円〜", text: "個別にお見積もりします。" },
    notes: [
      {
        text: "記帳をお任せいただく場合は、仕訳の数に応じて月額 11,000円から加算します。年末調整は1人あたり 2,200円、給与計算は月額 11,000円から。",
      },
      {
        text: "ここに書いていない料金が発生するときは、作業の前に必ずご相談します。",
        strong: true,
      },
    ] satisfies TextPart[],
  },
  flow: {
    id: "flow",
    title: "契約までに、だいたい3週間。",
    steps: [
      {
        title: "初回相談（無料）",
        text: "いまの困りごとと、会社の数字をざっくり伺います。来所でもオンラインでも。",
        when: "60分",
      },
      {
        title: "お見積もり",
        text: "年商・仕訳の数・訪問の希望から、月額と決算料を一覧でお出しします。",
        when: "3営業日以内",
      },
      {
        title: "いまの税理士からの引き継ぎ",
        text: "過去の申告書と帳簿を受け取ります。前の事務所への連絡は、こちらから行います。",
        when: "約2週間",
      },
      {
        title: "契約・はじまり",
        text: "担当とサブ担当の2人を決めて、最初の月次からスタートします。",
        when: "契約日から",
      },
    ],
  },
  people: {
    id: "people",
    title: "担当制。代理の人は来ません。",
    items: [
      {
        name: "高橋 さやか",
        role: "代表社員・税理士",
        quote: "「数字が苦手」は、説明する側の問題だと思っています。",
        text: "2004年税理士登録。製造業・建設業の顧問を中心に22年。2015年、あさひ会計を設立。",
        image: image("consult.jpg"),
      },
      {
        name: "村田 圭",
        role: "社員・税理士",
        quote: "会社を始める人の、最初の数字を一緒につくるのが好きです。",
        text: "2012年税理士登録。創業支援と融資に強く、年間40社の設立を担当。",
        image: image("sign.jpg"),
      },
    ],
  },
  officeInfo: {
    image: image("office.jpg"),
    alt: "事務所",
    caption: "名古屋・伏見　6階の相談室",
    rows: [
      { term: "名称", value: office.name },
      { term: "所在地", value: `${office.address}（伏見駅 徒歩3分）` },
      { term: "創業", value: "1996年（法人化 2015年）" },
      { term: "人数", value: "税理士 6名、スタッフ 14名" },
      { term: "営業時間", value: office.hours },
      { term: "電話", value: office.tel, numeric: true },
    ],
  },
  cta: {
    id: "contact",
    title: "まずは、いまの数字を見せてください。",
    text: "直近の決算書か試算表があれば、初回の60分で「いま何が起きているか」をお話しできます。なくても大丈夫です。",
    button: "初回の相談を申し込む",
    telLabel: `お電話は${office.hours}`,
  },
  footer: {
    note: `© ${office.name}　｜　このページはポートフォリオ用の架空の事務所です。人物の写真はフリー素材（ぱくたそ・Pexels）のモデルで、本文の人物とは関係ありません。`,
    navLabel: "フッター",
  },
};
