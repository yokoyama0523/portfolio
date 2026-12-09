import { index, layout, prefix, route } from "@react-router/dev/routes";
import { corpBase } from "./routing";

export default prefix(corpBase, [
  layout("samples/corp/layout.tsx", [
    index("samples/corp/pages/home.tsx"),
    route("about", "samples/corp/pages/about.tsx"),
    route("technology", "samples/corp/pages/technology.tsx"),
    route("works", "samples/corp/pages/works.tsx"),
    route("works/:slug", "samples/corp/pages/work.tsx"),
    route("company", "samples/corp/pages/company.tsx"),
    route("news", "samples/corp/pages/news.tsx"),
    route("news/:id", "samples/corp/pages/newsItem.tsx"),
    route("quote", "samples/corp/pages/quote.tsx"),
    route("quote/visit", "samples/corp/pages/visit.tsx"),
    route("admin/:section?/:id?", "samples/corp/pages/admin.tsx"),
  ]),
]);
