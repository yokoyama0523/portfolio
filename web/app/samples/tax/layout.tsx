import "@fontsource-variable/noto-sans-jp";
import { Outlet, useMatches } from "react-router";
import { cx } from "~/samples/shared/cx";
import { SampleCredit } from "~/samples/shared/SampleCredit";
import "./app.css";

type Handle = { root?: string };

export default function TaxLayout() {
  const page = useMatches().at(-1)?.handle as Handle | undefined;
  return (
    <div
      className={cx("credit-space bg-white font-jp tracking-2 text-ink antialiased", page?.root)}
    >
      <Outlet />
      <SampleCredit />
    </div>
  );
}
