import { shop } from "./catalog";
import { paths } from "./paths";

export const home = {
  meta: {
    title: `${shop.name}｜${shop.tagline}`,
    description: `${shop.name} 公式オンラインブティック。東京のアトリエで仕立てるプレタポルテ、バッグ、シューズ。税込11万円以上のご注文は送料無料、ギフトパッケージは無料です。`,
  },
  notice: ["Complimentary Shipping & Gift Packaging", "Returns Within 30 Days"],
  hero: {
    eyebrow: "Collection",
    title: shop.season,
    link: "Discover",
    to: paths.list(),
    image: "hero",
    focus: "right" as const,
    alt: "コンクリートの広い空間を、黒いツイードのコートで歩く女性",
  },
  intro: {
    title: shop.tagline,
    lines: [
      "東京のアトリエで、素材を選び、一着ずつ仕立てています。",
      "余計なものを足さず、長く手もとに置けるものだけを。",
    ],
  },
  editorial: [
    {
      id: "flap",
      image: "ed-bag",
      alt: "黒いキルティングのバッグを膝にのせて座る女性",
      eyebrow: "Bags",
      title: "The Quilted Flap Bag",
      link: "Discover",
      to: paths.item("flap-bag"),
    },
    {
      id: "shoes",
      image: "ed-shoes",
      alt: "つま先だけ光る黒いスリングバックで石の階段を降りる足もと",
      eyebrow: "Shoes",
      title: "Cap-Toe Slingbacks",
      link: "Discover",
      to: paths.list("shoes"),
    },
  ],
  newTitle: "New Arrivals",
  railPrev: "前の商品へ",
  railNext: "次の商品へ",
  seeAll: "View All",
  band: {
    image: "band",
    alt: "霧の窓を背に、黒いドレスで立つ女性",
    eyebrow: "Dresses",
    title: "The Little Black Dress",
    text: "飾りをひとつも持たない、仕立ての線だけの一着。",
    link: "Discover",
    to: paths.item("black-dress"),
  },
  categoriesTitle: "Shop by Category",
  categories: [
    { id: "outer", image: "tweed-coat-3" },
    { id: "tops", image: "cardigan-ecru-3" },
    { id: "bags", image: "flap-black-3" },
    { id: "shoes", image: "sling-3" },
  ],
  looksId: "looks",
  looksBand: {
    eyebrow: shop.season,
    title: "Lookbook",
    hint: "写真を選ぶと、そのルックのアイテムが見られます。",
    items: (n: number) => `${n} Pieces`,
  },
  services: {
    image: "gift",
    alt: "アイボリーのリボンをかけた黒いギフトボックス",
    title: "Maison Services",
    items: [
      {
        title: "Complimentary Shipping",
        text: "税込11万円以上のご注文は送料無料（沖縄・離島を除く）。14時までのご注文は当日に出荷します。",
        to: paths.guide("ship"),
      },
      {
        title: "Gift Packaging",
        text: "黒のボックスにアイボリーのリボンをかけて、無料でお包みします。メッセージカードも添えられます。",
        to: paths.guide("gift"),
      },
      {
        title: "Returns & Exchanges",
        text: "ご到着から30日以内でしたら、返品・交換を無料で承ります。",
        to: paths.guide("return"),
      },
    ],
    more: "Details",
  },
};
