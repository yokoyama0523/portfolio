import { Link } from "react-router";
import { samplePath } from "~/samples/catalog";
import { Lines } from "~/samples/shared/Lines";
import { studio } from "../content/studio";
import { serif } from "../ui";

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-20 flex items-start justify-between px-gut py-5.5 text-12 tracking-2 text-white mix-blend-difference">
      <Link className="text-16 font-black tracking-n2" to={samplePath("motion")}>
        {studio.logo.main}
        <i className={`${serif} ml-1 text-18`}>{studio.logo.sub}</i>
      </Link>
      <div className="font-jp text-place leading-place opacity-85 max-md:hidden">
        <Lines lines={studio.place} />
      </div>
      <nav className="flex gap-5 max-md:gap-3.5 max-md:text-11" aria-label={studio.navLabel}>
        {studio.nav.map((item) => (
          <a
            key={item.href}
            className="relative after:absolute after:right-full after:-bottom-0.75 after:left-0 after:h-px after:bg-white after:transition-right after:duration-300 hover:after:right-0"
            href={item.href}
            data-cur={item.cursor}
          >
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
