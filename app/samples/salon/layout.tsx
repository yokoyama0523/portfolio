import "@fontsource-variable/archivo/wdth.css";
import "@fontsource-variable/noto-sans-jp";
import { Outlet, useMatches } from "react-router";
import { cx } from "~/samples/shared/cx";
import { SampleCredit } from "~/samples/shared/SampleCredit";
import "./app.css";

type Handle = { root?: string };

export default function SalonLayout() {
  const page = useMatches().at(-1)?.handle as Handle | undefined;
  return (
    <div
      className={cx("credit-space bg-paper font-jp tracking-4 text-ink antialiased", page?.root)}
    >
      <Outlet />
      <SampleCredit />
    </div>
  );
}
