import { index, layout, prefix, route } from "@react-router/dev/routes";
import { ecBase } from "./routing";

const list = "samples/ec/pages/list.tsx";

export default prefix(ecBase, [
  layout("samples/ec/layout.tsx", [
    index("samples/ec/pages/home.tsx"),
    route("list", list, { id: "ec-list" }),
    route("list/page/:page", list, { id: "ec-list-page" }),
    route("list/:cat", list, { id: "ec-list-category" }),
    route("list/:cat/page/:page", list, { id: "ec-list-category-page" }),
    route("item", "samples/ec/legacy/item-query.tsx"),
    route("item/:id", "samples/ec/pages/item.tsx"),
    route("cart", "samples/ec/pages/cart.tsx"),
    route("checkout", "samples/ec/pages/checkout.tsx"),
    route("account/:tab?", "samples/ec/pages/account.tsx"),
    route("guide", "samples/ec/pages/guide.tsx"),
    route("admin/:section?/:page?/:id?", "samples/ec/pages/admin.tsx"),
  ]),
]);
