import "@fontsource-variable/noto-sans-jp";
import "@fontsource/shippori-mincho/500.css";
import "@fontsource/shippori-mincho/700.css";
import { Outlet, useMatches } from "react-router";
import { cx } from "./lib/cx";
import "./app.css";
import { Credit } from "./components/Credit";

type Handle = { root?: string };

export default function HouseLayout() {
  const page = useMatches().at(-1)?.handle as Handle | undefined;
  return (
    <div className={cx("bg-white font-got tracking-4 text-sumi antialiased", page?.root)}>
      <Outlet />
      <Credit />
    </div>
  );
}
