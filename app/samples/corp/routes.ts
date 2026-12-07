import { index, layout, prefix, route } from "@react-router/dev/routes";
import { corpBase } from "./routing";

export default prefix(corpBase, [
  layout("samples/corp/layout.tsx", [
    index("samples/corp/pages/home.tsx"),
    route("quote", "samples/corp/pages/quote.tsx"),
    route("quote/visit", "samples/corp/pages/visit.tsx"),
    route("admin/:section?/:id?", "samples/corp/pages/admin.tsx"),
  ]),
]);
