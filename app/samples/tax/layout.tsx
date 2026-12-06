import "@fontsource-variable/noto-sans-jp";
import { Outlet, useMatches } from "react-router";
import { cx } from "./lib/cx";
import "./app.css";
import { Credit } from "./components/Credit";

type Handle = { root?: string };

export default function TaxLayout() {
  const page = useMatches().at(-1)?.handle as Handle | undefined;
  return (
    <div className={cx("bg-white font-jp tracking-2 text-ink antialiased", page?.root)}>
      <Outlet />
      <Credit />
    </div>
  );
}
