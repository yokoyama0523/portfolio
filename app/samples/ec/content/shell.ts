import { categories } from "./catalog";
import { newArrivals, paths } from "./paths";

export const shell = {
  nav: [
    { to: paths.list(newArrivals), label: "New Arrivals" },
    ...categories.map((category) => ({
      to: paths.list(category.id),
      label: category.name,
    })),
    { to: paths.looks, label: "Lookbook" },
    { to: paths.guide(), label: "Client Services" },
  ],
  menuLabel: "メニュー",
  closeLabel: "閉じる",
  categoryLabel: "カテゴリー",
  search: { placeholder: "Search", label: "商品を探す", submit: "検索" },
  tools: { account: "マイページ", wish: "お気に入り", cart: "ショッピングバッグ" },
  drawerExtra: [
    { to: paths.account(), label: "My Account" },
    { to: paths.cart, label: "Shopping Bag" },
  ],
  demoSwitch: { label: "見本の画面の切り替え", store: "ストア", admin: "管理画面" },
  crumbs: { label: "現在地", home: "Home", separator: "/" },
  card: {
    isNew: "NEW",
    soldOut: "SOLD OUT",
    wish: "お気に入り",
    taxIncluded: "税込",
  },
  toast: { wishOn: "お気に入りに追加しました", wishOff: "お気に入りから外しました" },
};
