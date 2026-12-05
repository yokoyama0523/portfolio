import "@fontsource-variable/noto-sans-jp";
import "@fontsource/kaisei-tokumin/400.css";
import "@fontsource/kaisei-tokumin/500.css";
import { Outlet, useMatches } from "react-router";
import { cx } from "~/samples/shared/cx";
import { SampleCredit } from "~/samples/shared/SampleCredit";
import "./app.css";

type Handle = { root?: string };

export default function RyokanLayout() {
  const page = useMatches().at(-1)?.handle as Handle | undefined;
  return (
    <div
      className={cx(
        "credit-space bg-white font-got text-13.5 font-light tracking-6 text-fg antialiased",
        page?.root,
      )}
    >
      <Outlet />
      <SampleCredit />
    </div>
  );
}
