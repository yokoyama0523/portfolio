import "@fontsource-variable/noto-serif-jp";
import "@fontsource/zen-kaku-gothic-new/400.css";
import "@fontsource/zen-kaku-gothic-new/500.css";
import "@fontsource/zen-kaku-gothic-new/700.css";
import { Outlet, useMatches } from "react-router";
import { cx } from "~/samples/shared/cx";
import { SampleCredit } from "~/samples/shared/SampleCredit";
import "./app.css";

type Handle = { root?: string };

export default function CorpLayout() {
  const page = useMatches().at(-1)?.handle as Handle | undefined;
  return (
    <div className={cx("credit-space bg-white font-got text-ink antialiased", page?.root)}>
      <Outlet />
      <SampleCredit />
    </div>
  );
}
