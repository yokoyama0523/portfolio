export type Product = {
  id: string;
  category: string;
  name: string;
  price: number;
  sizes: string[];
  isNew?: boolean;
  rank: number;
  material: string;
  madeIn: string;
  description: string;
  care: string;
  variants: { color: string; images: string[] }[];
  measurements: Record<string, (number | string)[]>;
};

export const shop = {
  name: "ASAGI",
  tagline: "静けさを、仕立てる。",
  season: "WINTER 2026",
};

export const demoAccount = {
  email: "demo@example.com",
  password: "demo1234",
  name: "佐藤 あおい",
  kana: "サトウ アオイ",
};

export const categories = [
  { id: "outer", name: "Coats & Jackets", ja: "コート・ジャケット" },
  { id: "tops", name: "Knitwear & Tops", ja: "ニット・ブラウス" },
  { id: "dress", name: "Dresses", ja: "ドレス" },
  { id: "bottoms", name: "Skirts & Trousers", ja: "スカート・パンツ" },
  { id: "bags", name: "Bags", ja: "バッグ" },
  { id: "shoes", name: "Shoes", ja: "シューズ" },
  { id: "acc", name: "Accessories", ja: "アクセサリー" },
];

export const colorSwatches: Record<string, string> = {
  ブラック: "bg-swatch-black",
  エクリュ: "bg-swatch-ecru",
  アイボリー: "bg-swatch-ivory",
  ボルドー: "bg-swatch-bordeaux",
  ダークブラウン: "bg-swatch-brown",
  パール: "bg-swatch-pearl",
};

const unknownSwatch = "bg-swatch-none";

export const swatchOf = (color: string) => colorSwatches[color] ?? unknownSwatch;

const rtwSizes = ["34", "36", "38", "40"];
const shoeSizes = ["35", "36", "37", "38", "39"];
const oneSize = ["F"];

const leatherCare = "乾いた柔らかい布で拭いてください。水や油に注意してください。";
const dryClean = "ドライクリーニング（石油系）";

export const products: Product[] = [
  {
    id: "tweed-coat",
    category: "outer",
    name: "Raw-Edge Tweed Coat",
    price: 1078000,
    sizes: rtwSizes,
    isNew: true,
    rank: 1,
    material: "毛82% ナイロン10% 絹8%",
    madeIn: "日本製",
    description:
      "黒の糸に、ところどころエクリュを織り込んだブークレツイード。衿のない真っすぐなロングコートに仕立て、縁は飾らずに織り端をほどいたまま残しました。前は隠しボタンで、閉じると一本の線になります。",
    care: dryClean,
    variants: [{ color: "ブラック", images: ["tweed-coat-1", "tweed-coat-2", "tweed-coat-3"] }],
    measurements: {
      "34": [112, 50, 39, 59],
      "36": [113, 52, 40, 60],
      "38": [114, 54, 41, 61],
      "40": [115, 56, 42, 62],
    },
  },
  {
    id: "tailored-jacket",
    category: "outer",
    name: "Sharp-Shoulder Tailored Jacket",
    price: 638000,
    sizes: rtwSizes,
    isNew: true,
    rank: 3,
    material: "毛100%",
    madeIn: "日本製",
    description:
      "肩を高く張り、ウエストを細く絞ったシングルブレストのジャケット。粉を散らしたような凹凸のあるグラン・ド・プードルのウールを、黒一色で仕立てました。ボタンはひとつ、袖は手の甲にかかる長さです。",
    care: dryClean,
    variants: [{ color: "ブラック", images: ["jacket-1", "jacket-2", "jacket-3"] }],
    measurements: {
      "34": [66, 44, 40, 61],
      "36": [67, 46, 41, 62],
      "38": [68, 48, 42, 63],
      "40": [69, 50, 43, 64],
    },
  },
  {
    id: "quilted-jacket",
    category: "outer",
    name: "Quilted Lambskin Jacket",
    price: 1188000,
    sizes: rtwSizes,
    rank: 8,
    material: "表地：羊革　裏地：絹100%",
    madeIn: "イタリア製",
    description:
      "薄く柔らかなラムスキンに、細かなダイヤのキルティングを施した衿なしのジャケット。丈は腰骨にかかる短さで、前はスナップで留めます。光を抑えたマットな黒です。",
    care: "皮革専門のクリーニング",
    variants: [{ color: "ブラック", images: ["qjacket-1", "qjacket-2", "qjacket-3"] }],
    measurements: {
      "34": [50, 44, 37, 58],
      "36": [51, 46, 38, 59],
      "38": [52, 48, 39, 60],
      "40": [53, 50, 40, 61],
    },
  },
  {
    id: "cashmere-cardigan",
    category: "tops",
    name: "Fine Cashmere Cardigan",
    price: 297000,
    sizes: rtwSizes,
    rank: 2,
    material: "カシミヤ100%　ボタン：白蝶貝",
    madeIn: "日本製",
    description:
      "18ゲージの細い糸で編んだ、体に沿う丸首のカーディガン。前立てに小さな白蝶貝のボタンを並べ、裾と袖口は細いリブで締めました。素肌に一枚でも、ジャケットの下にも。",
    care: "手洗い（平干し）",
    variants: [
      { color: "エクリュ", images: ["cardigan-ecru-1", "cardigan-ecru-2", "cardigan-ecru-3"] },
      { color: "ブラック", images: ["cardigan-black-1", "cardigan-black-2", "cardigan-black-3"] },
    ],
    measurements: {
      "34": [54, 41, 34, 60],
      "36": [55, 43, 35, 61],
      "38": [56, 45, 36, 62],
      "40": [57, 47, 37, 63],
    },
  },
  {
    id: "bow-blouse",
    category: "tops",
    name: "Silk Pussy-Bow Blouse",
    price: 253000,
    sizes: rtwSizes,
    isNew: true,
    rank: 6,
    material: "絹100%",
    madeIn: "日本製",
    description:
      "とろみのあるシルククレープ・デシンのブラウス。衿元から長く垂れるボウは、結ばずに流しても。袖は肩から細く落とし、カフスで手首に沿わせました。",
    care: dryClean,
    variants: [{ color: "アイボリー", images: ["blouse-1", "blouse-2", "blouse-3"] }],
    measurements: {
      "34": [64, 46, 37, 61],
      "36": [65, 48, 38, 62],
      "38": [66, 50, 39, 63],
      "40": [67, 52, 40, 64],
    },
  },
  {
    id: "black-dress",
    category: "dress",
    name: "Crepe Little Black Dress",
    price: 572000,
    sizes: rtwSizes,
    rank: 4,
    material: "毛70% 絹30%",
    madeIn: "日本製",
    description:
      "膝にかかる丈の、黒いウールシルククレープのドレス。首元は詰めた丸首に、肩は高く張り、袖は手首まで細く。飾りはひとつもなく、仕立ての線だけで着る一着です。",
    care: dryClean,
    variants: [{ color: "ブラック", images: ["lbd-1", "lbd-2", "lbd-3"] }],
    measurements: {
      "34": [96, 41, 37, 60],
      "36": [97, 43, 38, 61],
      "38": [98, 45, 39, 62],
      "40": [99, 47, 40, 63],
    },
  },
  {
    id: "tweed-dress",
    category: "dress",
    name: "Tweed Sleeveless Dress",
    price: 682000,
    sizes: rtwSizes,
    isNew: true,
    rank: 9,
    material: "綿58% 毛30% ナイロン12%",
    madeIn: "日本製",
    description:
      "エクリュの糸を粗く織ったツイードを、袖のない真っすぐなシフトドレスに。首元と裾は織り端をほどいたまま、裏には絹を張りました。膝下の丈で、上にジャケットを重ねても。",
    care: dryClean,
    variants: [{ color: "エクリュ", images: ["tdress-1", "tdress-2", "tdress-3"] }],
    measurements: {
      "34": [98, 42, 33, "-"],
      "36": [99, 44, 34, "-"],
      "38": [100, 46, 35, "-"],
      "40": [101, 48, 36, "-"],
    },
  },
  {
    id: "tweed-skirt",
    category: "bottoms",
    name: "Tweed Pencil Skirt",
    price: 352000,
    sizes: rtwSizes,
    rank: 10,
    material: "毛82% ナイロン10% 絹8%",
    madeIn: "日本製",
    description:
      "コートと同じ黒のブークレツイードで仕立てた、膝丈のペンシルスカート。裾は織り端をほどいたまま、後ろに深いスリットを入れて歩きやすくしています。ウエストは高めです。",
    care: dryClean,
    variants: [{ color: "ブラック", images: ["tskirt-1", "tskirt-2", "tskirt-3"] }],
    measurements: {
      "34": [62, 33, 45],
      "36": [63, 35, 47],
      "38": [64, 37, 49],
      "40": [65, 39, 51],
    },
  },
  {
    id: "wide-trousers",
    category: "bottoms",
    name: "Wool Wide Trousers",
    price: 209000,
    sizes: rtwSizes,
    rank: 7,
    material: "毛100%",
    madeIn: "日本製",
    description:
      "目の詰んだウールギャバジンのハイウエストトラウザー。前のプリーツから裾まで折り目を通し、靴にかかる長さで脚を長く見せます。脇のポケットは斜めに。",
    care: dryClean,
    variants: [{ color: "ブラック", images: ["pants-1", "pants-2", "pants-3"] }],
    measurements: {
      "34": [80, 33, 47],
      "36": [81, 35, 49],
      "38": [82, 37, 51],
      "40": [83, 39, 53],
    },
  },
  {
    id: "flap-bag",
    category: "bags",
    name: "Quilted Flap Bag",
    price: 1386000,
    sizes: oneSize,
    isNew: true,
    rank: 5,
    material: "ラムスキン　金具：真鍮（マットシルバー）",
    madeIn: "イタリア製",
    description:
      "柔らかなラムスキンに、ダイヤのキルティングを施したフラップバッグ。留め具は小さな長方形ひとつだけ。革を通した細いチェーンは、肩に掛けても二重にして手に持っても。金具は光を抑えたマットシルバーです。",
    care: leatherCare,
    variants: [
      { color: "ブラック", images: ["flap-black-1", "flap-black-2", "flap-black-3"] },
      { color: "エクリュ", images: ["flap-ecru-1", "flap-ecru-2", "flap-ecru-3"] },
    ],
    measurements: { F: [15, 25, 7] },
  },
  {
    id: "soft-bag",
    category: "bags",
    name: "Crushed Quilted Bag",
    price: 1012000,
    sizes: oneSize,
    rank: 11,
    material: "ラムスキン　金具：真鍮（マットシルバー）",
    madeIn: "イタリア製",
    description:
      "芯を抜き、くしゃりと潰れるように仕立てた大きなキルティングバッグ。持つ人の手や肩の形に沿って、少しずつ形が変わっていきます。フラップは留めずに開けたままでも。",
    care: leatherCare,
    variants: [
      { color: "ブラック", images: ["soft-black-1", "soft-black-2", "soft-black-3"] },
      { color: "ボルドー", images: ["soft-bordeaux-1", "soft-bordeaux-2", "soft-bordeaux-3"] },
    ],
    measurements: { F: [24, 34, 10] },
  },
  {
    id: "quilted-tote",
    category: "bags",
    name: "Quilted Tote",
    price: 803000,
    sizes: oneSize,
    isNew: true,
    rank: 12,
    material: "カーフスキン",
    madeIn: "イタリア製",
    description:
      "A4の書類が入る、大きなキルティングのトート。ステッチの間隔を広くとり、ふくらみを抑えて端正に見せています。持ち手は肩に掛けられる長さです。",
    care: leatherCare,
    variants: [{ color: "ダークブラウン", images: ["tote-1", "tote-2", "tote-3"] }],
    measurements: { F: [30, 40, 13] },
  },
  {
    id: "card-holder",
    category: "bags",
    name: "Quilted Card Holder",
    price: 99000,
    sizes: oneSize,
    rank: 13,
    material: "ラムスキン",
    madeIn: "イタリア製",
    description:
      "表と裏に2つずつ、中央にひとつのカードポケット。ラムスキンにバッグと同じダイヤのキルティングを施し、コバは何度も塗り重ねて磨いています。",
    care: leatherCare,
    variants: [{ color: "ブラック", images: ["card-1", "card-2", "card-3"] }],
    measurements: { F: [7.5, 11, 0.6] },
  },
  {
    id: "slingbacks",
    category: "shoes",
    name: "Cap-Toe Slingback Pumps 65",
    price: 187000,
    sizes: shoeSizes,
    isNew: true,
    rank: 14,
    material: "アッパー：羊革、エナメル加工の牛革　ソール：革",
    madeIn: "イタリア製",
    description:
      "マットな黒のラムスキンに、つま先だけ黒のエナメルを重ねたスリングバック。同じ黒の光の違いで切り替えています。65mmのヒールで、一日中歩けます。",
    care: "柔らかい布で拭いてください。",
    variants: [{ color: "ブラック", images: ["sling-1", "sling-2", "sling-3"] }],
    measurements: {},
  },
  {
    id: "ballet-flats",
    category: "shoes",
    name: "Lambskin Ballet Flats",
    price: 143000,
    sizes: shoeSizes,
    rank: 15,
    material: "アッパー：羊革　ソール：革",
    madeIn: "イタリア製",
    description:
      "素足のように薄いラムスキンで包んだバレエシューズ。履き口に細い革のパイピングを通し、つま先は少しだけ角をとっています。",
    care: "柔らかい布で拭き、同色のクリームで手入れしてください。",
    variants: [{ color: "ブラック", images: ["ballet-1", "ballet-2", "ballet-3"] }],
    measurements: {},
  },
  {
    id: "loafers",
    category: "shoes",
    name: "Calfskin Loafers",
    price: 154000,
    sizes: shoeSizes,
    rank: 16,
    material: "アッパー：牛革　ソール：革",
    madeIn: "イタリア製",
    description:
      "細身のアーモンドトウに、マットシルバーの細いバーを渡したローファー。つま先のモカシンは手で縫っています。薄い革底で、足になじむまでが早い一足です。",
    care: "柔らかい布で拭き、同色のクリームで手入れしてください。",
    variants: [{ color: "ブラック", images: ["loafer-1", "loafer-2", "loafer-3"] }],
    measurements: {},
  },
  {
    id: "pearl-necklace",
    category: "acc",
    name: "Baroque Pearl Necklace",
    price: 242000,
    sizes: oneSize,
    rank: 17,
    material: "淡水パール、絹糸",
    madeIn: "日本製",
    description:
      "ひと粒ずつ形の違うバロックパールを、絹糸で結びながらつないだロングネックレス。一連で長く垂らしても、二重に巻いても着けられます。",
    care: "使ったあとは柔らかい布で拭いてください。",
    variants: [{ color: "パール", images: ["necklace-1", "necklace-2", "necklace-3"] }],
    measurements: { F: [100, "-", "-"] },
  },
  {
    id: "pearl-earrings",
    category: "acc",
    name: "Baroque Pearl Earrings",
    price: 88000,
    sizes: oneSize,
    rank: 18,
    material: "淡水パール、銀（マット仕上げ）",
    madeIn: "日本製",
    description:
      "形の揃わないバロックパールをひと粒ずつ、細い銀のフックに下げたイヤリング。左右で少しずつ表情が違います。",
    care: "使ったあとは柔らかい布で拭いてください。",
    variants: [{ color: "パール", images: ["earring-1", "earring-2", "earring-3"] }],
    measurements: { F: [3.2, 1.2, 1] },
  },
  {
    id: "sunglasses",
    category: "acc",
    name: "Slim Rectangle Sunglasses",
    price: 93500,
    sizes: oneSize,
    rank: 19,
    material: "フレーム：アセテート　レンズ：ナイロン",
    madeIn: "日本製",
    description:
      "細く横に長い、長方形のサングラス。黒のアセテートを薄く削り出し、テンプルの金具も見えないように埋め込みました。紫外線カット率99%以上。",
    care: "付属のクロスで拭いてください。",
    variants: [{ color: "ブラック", images: ["glasses-1", "glasses-2", "glasses-3"] }],
    measurements: { F: [4, 14.5, 14] },
  },
];

export const measurementLabels: Record<string, string[]> = {
  outer: ["着丈", "身幅", "肩幅", "袖丈"],
  tops: ["着丈", "身幅", "肩幅", "袖丈"],
  dress: ["着丈", "身幅", "肩幅", "袖丈"],
  bottoms: ["丈", "ウエスト（平置き）", "ヒップ（平置き）"],
  bags: ["高さ", "幅", "マチ"],
  shoes: [],
  acc: ["縦", "横", "奥行き"],
};

export const looks = [
  {
    image: "tweed-coat-2",
    title: "LOOK 01",
    items: ["tweed-coat", "cashmere-cardigan", "wide-trousers", "slingbacks"],
  },
  {
    image: "jacket-2",
    title: "LOOK 02",
    items: ["tailored-jacket", "bow-blouse", "wide-trousers", "slingbacks"],
  },
  {
    image: "qjacket-2",
    title: "LOOK 03",
    items: ["quilted-jacket", "tweed-skirt", "ballet-flats"],
  },
  { image: "lbd-2", title: "LOOK 04", items: ["black-dress", "pearl-earrings", "slingbacks"] },
  { image: "tdress-2", title: "LOOK 05", items: ["tweed-dress", "pearl-necklace", "ballet-flats"] },
  { image: "blouse-2", title: "LOOK 06", items: ["bow-blouse", "tweed-skirt", "slingbacks"] },
  {
    image: "cardigan-black-2",
    title: "LOOK 07",
    items: ["cashmere-cardigan", "wide-trousers", "pearl-necklace"],
  },
  {
    image: "tskirt-2",
    title: "LOOK 08",
    items: ["tweed-skirt", "cashmere-cardigan", "ballet-flats"],
  },
];
