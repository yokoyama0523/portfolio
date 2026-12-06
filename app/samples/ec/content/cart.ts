import { shop } from "./catalog";

export const cartPage = {
  meta: { title: `ショッピングバッグ｜${shop.name}`, slug: "cart/", noindex: true },
  title: "Shopping Bag",
  empty: ["ショッピングバッグにお品物が入っていません。"],
  emptyLink: "新作を見る",
  variant: (color: string, size: string, price: string) => `${color} / サイズ ${size} / ${price}`,
  decrease: "減らす",
  increase: "増やす",
  remove: "削除",
  fixed: (n: number) => `在庫が${n}点のため、数量を${n}点に直しました。`,
  few: (n: number) => `残り${n}点`,
  fewAt: 2,
  taxIncluded: "税込",
  summaryTitle: "Order Summary",
  subtotal: (count: number) => `小計（${count}点）`,
  shipping: "送料",
  free: "無料",
  total: "合計（税込）",
  shipTo: (pref: string) => `${pref}へ`,
  shipLater: "お届け先の入力後に表示",
  remaining: (rest: string) => `あと ${rest} で送料が無料になります（沖縄・離島を除く）。`,
  services: (freeFrom: string, giftFee: number) =>
    `税込${freeFrom}以上で送料無料（沖縄・離島を除く）。ギフトパッケージは${giftFee ? `${giftFee.toLocaleString("ja-JP")}円` : "無料"}です。`,
  checkout: "ご注文手続きへ",
  methods: "クレジットカード・コンビニ払い・代金引換が使えます。",
  cardOnly: (limit: string) =>
    `お支払い合計が${limit}を超えるため、クレジットカードでのお支払いになります。`,
  recentTitle: "Recently Viewed",
  recentCount: 4,
};
