import { shop } from "./catalog";
import { paths } from "./paths";

export const itemPage = {
  title: (name: string) => `${name}｜${shop.name}`,
  colorLabel: "カラー",
  sizeLabel: "サイズ",
  sizeGuide: "サイズガイドを見る",
  pickSize: "サイズを選んでください",
  soldOutSize: "このサイズは売り切れです。入荷のご案内はクライアントサービスで承ります。",
  inStock: "オンラインでご購入いただけます",
  add: "ショッピングバッグに追加",
  soldOut: "売り切れ",
  wishAdd: "お気に入りに追加",
  wishAdded: "お気に入りに追加済み",
  isNew: "NEW",
  taxIncluded: "税込",
  services: [
    "税込11万円以上で送料無料（沖縄・離島を除く）。14時までのご注文は当日出荷。",
    "メゾンのギフトパッケージでお包みします（無料）。",
    "ご到着から30日以内の返品・交換を承ります。",
  ],
  sections: {
    description: "商品説明",
    material: "素材・お手入れ",
    measurements: "サイズ表（cm）",
    delivery: "配送・返品",
  },
  materialLines: (material: string, madeIn: string, care: string) => [
    `素材：${material}`,
    madeIn,
    `お手入れ：${care}`,
  ],
  delivery: [
    "14時までのご注文は当日に出荷し、地域により翌日から3日ほどでお届けします。送料はお届け先の地域で決まり、税込11万円以上のご注文は無料です（沖縄・離島を除く）。",
    "ご到着から30日以内でしたら、未使用のものに限り返品・交換を承ります。返送の手配もこちらでいたします。",
  ],
  deliveryLink: { to: paths.guide("return"), label: "くわしくは返品・交換のご案内へ" },
  sizeColumn: "サイズ",
  shoesNote:
    "シューズはヨーロッパサイズです。35が22.5cm、36が23cm、37が23.5〜24cm、38が24.5cm、39が25cmを目安にお選びください。",
  relatedTitle: "You May Also Like",
  relatedCount: 4,
  recentTitle: "Recently Viewed",
  recentCount: 4,
  modal: {
    label: "サイズガイド",
    title: "サイズガイド",
    close: "閉じる",
    note: "平置きで測った寸法です。製品によって1cmほどの誤差があります。サイズのご相談はクライアントサービスでも承ります。",
  },
  mini: {
    label: "ショッピングバッグに追加しました",
    title: "ショッピングバッグに追加しました",
    close: "閉じる",
    cart: "ショッピングバッグを見る",
    keep: "買い物を続ける",
  },
  imageAlt: (name: string, color: string, n: number) => `${name} ${color} ${n}`,
  notFound: {
    title: `商品が見つかりません｜${shop.name}`,
    text: "この商品は見つかりませんでした。",
    back: "商品一覧へ",
  },
  legacy: { title: `商品｜${shop.name}`, slug: "item/", lead: "商品一覧" },
};
