import { Link } from "react-router";
import { paths } from "../../content/paths";
import type { Work } from "../../content/works";
import { worksPage } from "../../content/works";
import { Img } from "../Img";
import { TextLink } from "../site/TextLink";

export function NextWork({ work }: { work: Work }) {
  return (
    <nav aria-label={worksPage.next} className="border-t border-rule px-gut py-sec">
      <Link to={paths.work(work.slug)} className="group grid items-center gap-8 md:grid-cols-12">
        <span className="md:col-span-7">
          <span className="block text-13 tracking-8 text-mute">{worksPage.next}</span>
          <span className="mt-4 block font-min text-head leading-head tracking-2 transition-colors duration-300 group-hover:text-blue">
            {work.title}
          </span>
          <span className="mt-3 block text-13 tracking-6 text-mute">{work.industry}</span>
        </span>
        <span className="block aspect-4/3 overflow-hidden bg-steel md:col-span-4 md:col-start-9">
          <Img
            image={work.image}
            alt={work.alt}
            className="grade size-full object-cover transition-transform duration-1000 ease-precise group-hover:scale-104"
          />
        </span>
      </Link>
      <TextLink to={paths.works} className="mt-14">
        {worksPage.back}
      </TextLink>
    </nav>
  );
}
