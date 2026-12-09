import { useState } from "react";
import { Link } from "react-router";
import { home } from "../../content/home";
import { paths } from "../../content/paths";
import { works } from "../../content/works";
import { Img } from "../Img";
import { Reveal } from "../Reveal";
import { TextLink } from "../site/TextLink";
import { WorkPreview } from "./WorkPreview";

export function RecentWorks() {
  const text = home.works;
  const items = works.slice(0, text.count);
  const [active, setActive] = useState<number | null>(null);
  return (
    <section aria-labelledby="works-title" className="px-gut py-sec">
      <div className="grid gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <h2 id="works-title" className="font-min text-head leading-head font-medium tracking-2">
            <span className="block overflow-hidden pb-descend">
              <span className="mask-rise">{text.title}</span>
            </span>
          </h2>
          <p className="mt-6 text-15 leading-body tracking-4 text-ink-2 rise-in delay-200">
            {text.lead}
          </p>
        </Reveal>
        <div className="lg:col-span-8">
          <ul className="border-t border-ink" onPointerLeave={() => setActive(null)}>
            {items.map((work, i) => (
              <li key={work.slug} className="border-b border-rule">
                <Link
                  to={paths.work(work.slug)}
                  onPointerEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onBlur={() => setActive(null)}
                  className="group grid grid-cols-work items-center gap-x-8 gap-y-2 py-7 max-md:grid-cols-work-sm max-md:gap-x-5"
                >
                  <span className="aspect-square w-16 overflow-hidden bg-steel md:hidden">
                    <Img image={work.image} className="grade size-full object-cover" />
                  </span>
                  <span className="grid gap-2">
                    <span className="font-min text-work tracking-4 transition-shift duration-500 ease-precise group-hover:translate-x-2 group-hover:text-blue">
                      {work.title}
                    </span>
                    <span className="text-12.5 tracking-6 text-mute md:hidden">
                      {work.industry}　{work.material}
                    </span>
                  </span>
                  <span className="text-13 tracking-6 text-mute max-md:hidden">
                    {work.industry}
                  </span>
                  <span className="text-13 tracking-4 text-mute max-md:hidden">
                    {work.material}
                  </span>
                  <span className="text-right font-num text-13 tracking-4 text-mute max-md:hidden">
                    {work.year}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-12 flex justify-end">
            <TextLink to={text.link.to}>{text.link.label}</TextLink>
          </div>
        </div>
      </div>
      <WorkPreview images={items.map((work) => work.image)} active={active} />
    </section>
  );
}
