export const sampleCopy = {
  maker: (brand: string, name: string) => `${brand}（${name}）`,
  pageDescription: (brand: string, kind: string, page: string) =>
    page === brand
      ? `${brand}（架空の${kind}）。`
      : `${brand}（架空の${kind}）の「${page}」のページ。`,
  disclaimer: (maker: string, kind: string) =>
    `${maker}が制作した${kind}のWebサイトのサンプルで、名前や所在地は架空です。`,
  credit: {
    label: "制作サンプルについて",
    home: (brand: string) => `${brand} トップ`,
    notice: "Webサイト制作のサンプルです。登場する会社・店舗・人物はすべて架空です。",
    analytics: "アクセス解析に Google アナリティクスを使用しています。",
  },
};
