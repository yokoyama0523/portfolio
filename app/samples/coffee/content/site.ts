const maker = {
  brand: "Saku²",
  name: "Yuki Yokoyama",
  specialty: "ハイクオリティホームページ",
  home: "/",
};

export const site = {
  name: "KUMO ROASTERY",
  kind: "コーヒー豆の通販",
  home: "/portfolio/coffee/",
  origin: "https://yokoyama-dev.com",
  locale: "ja_JP",
  siteName: maker.brand,
  author: maker.name,
  titlePrefix: [maker.brand, maker.specialty],
  pageDescription: (brand: string, page: string) =>
    page === brand
      ? `${brand}（架空のコーヒー豆の通販）。`
      : `${brand}（架空のコーヒー豆の通販）の「${page}」のページ。`,
  disclaimer: `${maker.brand}（${maker.name}）が制作したコーヒー豆の通販のWebサイトのサンプルで、名前や所在地は架空です。`,
};

export const credit = {
  label: "制作サンプルについて",
  navLabel: "制作者のサイト",
  notes: [
    "Webサイト制作のサンプルです。登場する会社・店舗・人物はすべて架空です。",
    "アクセス解析に Google アナリティクスを使用しています。",
  ],
  works: {
    label: "制作実績",
    href: "/portfolio/",
    items: [
      { label: "ASAGI", href: "/portfolio/ec/" },
      { label: "まどべ歯科", href: "/portfolio/dental/" },
      { label: "株式会社ミナト精機", href: "/portfolio/corp/" },
      { label: "KUMO ROASTERY", href: "/portfolio/coffee/" },
      { label: "土と火", href: "/portfolio/ceramic/" },
      { label: "税理士法人あさひ会計", href: "/portfolio/tax/" },
      { label: "杉浦工務店", href: "/portfolio/house/" },
      { label: "湯宿 ゆらぎ", href: "/portfolio/ryokan/" },
      { label: "SOU.hair", href: "/portfolio/salon/" },
      { label: "VOID/FORM", href: "/portfolio/motion/" },
    ],
  },
  maker: {
    brand: maker.brand,
    tagline: maker.specialty,
    href: maker.home,
    label: `${maker.brand} トップ`,
    copyright: `© 2026 ${maker.name}`,
  },
  links: [
    { label: "サービス", href: "/service/" },
    { label: "制作の流れ", href: "/service/#process" },
    { label: "運営者情報", href: "/about/" },
    {
      label: "クラウドワークス",
      href: "https://crowdworks.jp/public/employees/5842694",
      external: true,
    },
  ],
};
