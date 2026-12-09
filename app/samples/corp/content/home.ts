import { image, wideImage } from "../assets";
import { paths } from "./paths";

export const home = {
  meta: {
    title: "株式会社ミナト精機",
    description:
      "横浜の精密部品メーカー、ミナト精機（架空）のWebサイト。医療機器・半導体製造装置・光学機器の部品を、試作1個から量産まで削っています。",
  },
  hero: {
    lines: [
      ["誰にも", "気づかれない"],
      ["部品を、", "つくっています。"],
    ],
    lead: "医療機器、半導体製造装置、光学機器。その内側には、止まらず、狂わず、働き続ける部品があります。ミナト精機は横浜の工場で、そうした部品を試作1個から量産まで削っています。",
    image: wideImage("hero.jpg"),
    alt: "5軸マシニングセンタがクーラントを浴びながらアルミの部品を削るところ",
    caption: "横浜工場　第一棟",
  },
  intro: {
    title: [["良い部品は、"], ["組み込まれた", "あとに"], ["分かります。"]],
    body: [
      "装置の中に収まった部品は、二度と人の目に触れません。だから私たちは、図面に書かれていない使われ方まで想像して削ります。",
      "1968年の創業から、つくってきた部品はおよそ1万2千種類。その多くが、いまもどこかの装置の中で黙って働いています。",
    ],
    link: { label: "私たちについて", to: paths.about },
    images: [
      { image: image("stock.jpg"), alt: "棚に並ぶ丸棒の材料" },
      { image: image("turning.jpg"), alt: "旋盤でステンレスの軸を削るところ" },
      { image: image("floor.jpg"), alt: "マシニングセンタが並ぶ第一棟" },
      { image: image("eq-lathe.jpg"), alt: "扉を開けた複合加工機" },
    ],
  },
  capabilities: {
    title: [["削る、"], ["磨く、"], ["測る。"]],
    lead: "5軸の切削から鏡面に近い研削、1000分の1ミリの測定まで。工程を一つの工場で完結させているから、精度にも納期にも責任を持てます。",
    items: [
      {
        id: "cutting",
        name: "切削加工",
        body: "5軸マシニングセンタで、つかみ直さずに5つの面を削ります。",
        spec: "位置の精度 ±0.002mm",
        image: image("cutting.jpg"),
        alt: "5軸マシニングセンタがアルミの部品を削っているところ",
      },
      {
        id: "grinding",
        name: "研削加工",
        body: "焼入れした鋼や超硬材を、砥石で少しずつ仕上げます。",
        spec: "面の粗さ Ra 0.05μm",
        image: image("grinding.jpg"),
        alt: "円筒研削盤で焼入れした軸を仕上げているところ",
      },
      {
        id: "measuring",
        name: "測定",
        body: "20℃に保った測定室で、指定の寸法を全数測ります。",
        spec: "三次元測定機 3台",
        image: image("measuring.jpg"),
        alt: "三次元測定機でアルミの部品を測っているところ",
      },
    ],
    link: { label: "技術を詳しく見る", to: paths.technology },
  },
  works: {
    title: "最近の仕事",
    lead: "どんな部品を、どんな条件でつくったか。",
    link: { label: "実績をすべて見る", to: paths.works },
    count: 5,
  },
  night: {
    title: [["夜も、"], ["止まらない", "工場。"]],
    body: "夜のあいだは、ロボットが材料を入れ替えながら無人で削り続けます。朝になると人が測り、確かめ、仕上げる。この分担で、短い納期と安定した精度を両立しています。",
    image: image("robot.jpg"),
    alt: "夜の工場でロボットが加工機に材料を入れているところ",
    link: { label: "工程を見る", to: `${paths.technology}#flow` },
  },
  news: {
    title: "お知らせ",
    count: 3,
  },
};
