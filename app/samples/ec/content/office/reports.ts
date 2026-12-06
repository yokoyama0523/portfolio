export const trafficSources = [
  { id: "organic", label: "検索（自然検索）", share: 0.34, cvr: 0.0021 },
  { id: "instagram", label: "Instagram", share: 0.27, cvr: 0.0012 },
  { id: "direct", label: "直接", share: 0.17, cvr: 0.0034 },
  { id: "mail", label: "メールマガジン", share: 0.09, cvr: 0.0058 },
  { id: "ads", label: "広告", share: 0.08, cvr: 0.0009 },
  { id: "referral", label: "ほかのサイト", share: 0.05, cvr: 0.0015 },
];

export const devices = [
  { id: "mobile", label: "スマートフォン", share: 0.71 },
  { id: "desktop", label: "パソコン", share: 0.24 },
  { id: "tablet", label: "タブレット", share: 0.05 },
];

export const topPages = [
  { path: "/", label: "トップ", share: 0.31 },
  { path: "/list/", label: "商品一覧", share: 0.19 },
  { path: "/item/tweed-coat/", label: "Raw-Edge Tweed Coat", share: 0.08 },
  { path: "/item/flap-bag/", label: "Quilted Flap Bag", share: 0.07 },
  { path: "/item/cashmere-cardigan/", label: "Fine Cashmere Cardigan", share: 0.05 },
  { path: "/guide/", label: "ご利用ガイド", share: 0.03 },
];

export const funnel = [
  { id: "sessions", label: "訪問", rate: 1 },
  { id: "product", label: "商品ページを見た", rate: 0.46 },
  { id: "cart", label: "カートに入れた", rate: 0.034 },
  { id: "checkout", label: "手続きへ進んだ", rate: 0.016 },
];

export const reportsPage = {
  ranges: [
    { id: "7", label: "過去7日", days: 7 },
    { id: "30", label: "過去30日", days: 30 },
    { id: "60", label: "過去60日", days: 60 },
  ],
  rangeLabel: "集計する期間",
  compare: "数字の下の増減は、すぐ前の同じ長さの期間との比較です。",
  csv: "CSVを書き出す",
  sales: {
    kpis: {
      gross: "売上（税込）",
      net: "純売上",
      orders: "注文数",
      average: "客単価",
      discount: "割引",
      refund: "返金",
    },
    netNote: "純売上は、売上から割引と返金を引き、送料と手数料を除いた金額です。",
    chart: "日ごとの売上",
    chartNow: "この期間",
    chartBefore: "前の期間",
    byPay: "支払い方法ごと",
    byChannel: "受付の経路ごと",
    table: "日ごとの内訳",
    columns: {
      day: "日付",
      orders: "注文",
      units: "点数",
      gross: "商品の売上",
      discount: "割引",
      ship: "送料・手数料",
      total: "合計",
    },
    total: "合計",
    csvName: "sales.csv",
  },
  products: {
    ranking: "商品ごとの売上",
    columns: {
      rank: "順位",
      product: "商品",
      units: "販売数",
      sales: "売上",
      share: "構成比",
      returns: "返品・交換",
    },
    byCategory: "カテゴリーごと",
    bySize: "サイズごとの販売数",
    sizeKinds: { wear: "ウェア", shoes: "シューズ", free: "フリーサイズ" },
    csvName: "products-report.csv",
    none: "この期間の販売はありません。",
    units: (count: number) => `${count}点`,
  },
  customers: {
    kpis: {
      buyers: "購入したお客さま",
      fresh: "初めてのお客さま",
      repeat: "リピートのお客さま",
      members: "会員の購入の割合",
    },
    byPref: "都道府県ごとの売上",
    byRank: "ランクごとの売上",
    newVsRepeat: "初めてとリピートの売上",
    top: "購入額の多いお客さま",
    columns: { customer: "お客さま", orders: "注文", sales: "売上" },
    fresh: "初めて",
    repeat: "リピート",
    none: "この期間の購入はありません。",
  },
  access: {
    note: "アクセスの数は、アクセス解析から1日1回取り込んだ値です。",
    kpis: {
      sessions: "訪問",
      users: "訪問した人",
      cvr: "購入率",
      bounce: "直帰率",
    },
    chart: "日ごとの訪問",
    chartNow: "この期間",
    chartBefore: "前の期間",
    sources: "流入元",
    devices: "端末",
    pages: "よく見られたページ",
    funnel: "購入までの流れ",
    columns: {
      source: "流入元",
      sessions: "訪問",
      orders: "注文",
      cvr: "購入率",
      page: "ページ",
      views: "表示回数",
    },
    funnelDone: "購入した",
  },
};
