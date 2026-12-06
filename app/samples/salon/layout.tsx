import "@fontsource-variable/archivo/wdth.css";
import "@fontsource-variable/noto-sans-jp";
import { Outlet, useMatches } from "react-router";
import { cx } from "./lib/cx";
import "./app.css";
import { Credit } from "./components/Credit";

type Handle = { root?: string };

export default function SalonLayout() {
  const page = useMatches().at(-1)?.handle as Handle | undefined;
  return (
    <div className={cx("bg-paper font-jp tracking-4 text-ink antialiased", page?.root)}>
      <Outlet />
      <Credit />
    </div>
  );
}
