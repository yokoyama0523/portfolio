import { shop } from "./catalog";
import { shippingDefaults } from "./shipping";

type Block =
  | { kind: "p"; text: string }
  | { kind: "table"; head: string[]; rows: string[][] }
  | { kind: "list"; items: string[] };

export type GuideSection = { id: string; title: string; toc: string; blocks: Block[] };

export const guidePage = {
  meta: { title: `ご利用ガイド｜${shop.name}`, slug: "guide/" },
  title: "Client Services",
  tocLabel: "目次",
  sections: [
    {
      id: "ship",
      title: "Shipping",
      toc: "Shipping",
      blocks: [
        {
          kind: "p",
          text: "送料はお届け先の地域で決まります。税込11万円以上のご注文は送料無料です（沖縄は対象外）。",
        },
        {
          kind: "table",
          head: ["地域", "送料（税込）", "お届けの目安"],
          rows: shippingDefaults.zones.map((zone) => [
            `${zone.name}（${zone.prefs.length > 1 ? `${zone.prefs.length}都府県` : zone.prefs[0]}）`,
            `${zone.fee.toLocaleString("ja-JP")}円${zone.free ? "" : "（送料無料の対象外）"}`,
            zone.days === 1 ? "出荷の翌日" : `出荷の${zone.days}日後`,
          ]),
        },
        {
          kind: "p",
          text: `離島へは送料に離島中継料${shippingDefaults.islandFee.toLocaleString("ja-JP")}円を足し、お届けまで${shippingDefaults.islandDays}日ほど長くかかります。離島へのお届けは日にちと時間帯を指定できません。`,
        },
        {
          kind: "list",
          items: [
            `${shippingDefaults.cutoffHour}時までのご注文は当日に出荷します（日曜は翌日）`,
            "コンビニ払いは、ご入金を確認した翌日に出荷します",
            `お届け日は、最短の日から${shippingDefaults.pickDays}日のあいだで指定できます`,
            `時間帯は ${shippingDefaults.slots.join("・")} から選べます`,
            "お受け取りにはご署名をいただきます",
          ],
        },
      ],
    },
    {
      id: "gift",
      title: "Gift Packaging",
      toc: "Gift Packaging",
      blocks: [
        {
          kind: "p",
          text: "すべてのお品物を、メゾンのギフトパッケージでお包みできます（無料）。黒のボックスにアイボリーのリボンをかけ、メッセージカードを添えます。",
        },
        {
          kind: "list",
          items: [
            "ご注文の手続きで「ギフトパッケージでお包みする」を選んでください",
            "金額のわかるもの（納品書など）は同封しません",
            "ご自宅用のお品物も、同じ箱と薄紙でお届けします",
          ],
        },
      ],
    },
    {
      id: "return",
      title: "Returns & Exchanges",
      toc: "Returns & Exchanges",
      blocks: [
        {
          kind: "p",
          text: `ご到着から30日以内でしたら、返品・交換を承ります。返送の手配は${shop.name}がいたしますので、送料はかかりません。`,
        },
        {
          kind: "list",
          items: [
            "未使用で、タグ・箱・付属品がそろっているもの",
            "マイページの注文履歴から「返品・交換」を押すか、クライアントサービスへご連絡ください",
            "交換はサイズ・カラーの変更に限ります",
            "不良品は期間を問わず交換・返金します",
          ],
        },
        {
          kind: "p",
          text: "ピアス・イヤリングなど身につけるアクセサリーは、衛生上の理由から返品できません。",
        },
      ],
    },
    {
      id: "pay",
      title: "Payment",
      toc: "Payment",
      blocks: [
        {
          kind: "table",
          head: ["方法", "手数料", "備考"],
          rows: [
            ["クレジットカード", "無料", "VISA / Master / JCB / AMEX。一括払いのみ"],
            [
              "コンビニ払い",
              "無料",
              "ご注文後にお支払い番号をメール。3日以内にお支払い。入金確認後に発送",
            ],
            [
              "代金引換",
              shippingDefaults.codTiers
                .map(
                  (tier) => `${(tier.upTo / 10000).toLocaleString("ja-JP")}万円まで ${tier.fee}円`,
                )
                .join("、"),
              "配達時に現金で",
            ],
          ],
        },
        {
          kind: "p",
          text: `コンビニ払いと代金引換は、お支払い合計が${(shippingDefaults.payLimit / 10000).toLocaleString("ja-JP")}万円までのご注文で使えます。`,
        },
        { kind: "p", text: "表示価格はすべて税込です。領収書は注文履歴から発行できます。" },
      ],
    },
    {
      id: "size",
      title: "Size Guide",
      toc: "Size Guide",
      blocks: [
        {
          kind: "p",
          text: "ウェアはフランスサイズです。商品ごとの寸法は、各商品ページの「サイズ表」に載せています。",
        },
        {
          kind: "table",
          head: ["サイズ", "日本サイズの目安", "バスト", "ウエスト", "ヒップ"],
          rows: [
            ["34", "5号（XS）", "76〜79", "58〜61", "82〜85"],
            ["36", "7号（S）", "79〜82", "61〜64", "85〜88"],
            ["38", "9号（M）", "82〜85", "64〜67", "88〜91"],
            ["40", "11号（L）", "85〜88", "67〜70", "91〜94"],
          ],
        },
        {
          kind: "table",
          head: ["シューズ", "35", "36", "37", "38", "39"],
          rows: [["足の長さ（cm）", "22.5", "23", "23.5〜24", "24.5", "25"]],
        },
        {
          kind: "p",
          text: "迷ったときは、クライアントサービスでご相談ください（11〜19時）。",
        },
      ],
    },
  ] satisfies GuideSection[],
  member: {
    id: "member",
    title: "Membership",
    text: "会員登録は無料です。注文履歴の確認、お届け先の保存、お気に入りの保存ができます。",
  },
  faq: {
    id: "faq",
    title: "FAQ",
    mark: "Q. ",
    items: [
      {
        q: "注文のあとにサイズを変えられますか",
        a: "発送前なら変更できます。注文番号を添えて、クライアントサービスへご連絡ください。発送後は、ご到着後に交換の手続きをお願いします。",
      },
      {
        q: "売り切れの商品は入荷しますか",
        a: "コレクションのお品物は数に限りがあります。入荷のご案内をご希望の場合は、クライアントサービスで承ります。",
      },
      {
        q: "パンツの裾上げはできますか",
        a: "青山本店のアトリエで、無料でお直しします。オンラインでご購入のお品物もお持ちください。",
      },
      {
        q: "ギフトパッケージにメッセージを添えられますか",
        a: "はい。ご注文の手続きで「ギフトパッケージでお包みする」を選ぶと、メッセージカードをお付けします。",
      },
      {
        q: "実店舗はありますか",
        a: "東京・南青山に本店があります。オンラインでご購入のお品物の受け取りと、返品・交換もできます。",
      },
    ],
  },
};
