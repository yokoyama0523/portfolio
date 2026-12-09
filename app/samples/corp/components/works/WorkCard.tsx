import { Link } from "react-router";
import { paths } from "../../content/paths";
import type { Work } from "../../content/works";
import { Img } from "../Img";
import { Reveal } from "../Reveal";

export function WorkCard({ work, priority }: { work: Work; priority?: boolean }) {
  return (
    <Reveal className="rise-in">
      <Link to={paths.work(work.slug)} className="group block">
        <span className="block aspect-4/3 overflow-hidden bg-steel">
          <Img
            image={work.image}
            alt={work.alt}
            priority={priority}
            className="grade size-full object-cover transition-transform duration-1000 ease-precise group-hover:scale-104"
          />
        </span>
        <span className="mt-5 flex gap-5 text-12.5 tracking-6 text-mute">
          <span>{work.industry}</span>
          <span className="font-num tracking-4">{work.year}</span>
        </span>
        <span className="mt-2 block font-min text-24 tracking-4 transition-colors duration-300 group-hover:text-blue">
          {work.title}
        </span>
        <span className="mt-3 block text-14 leading-relaxed tracking-4 text-ink-2">
          {work.summary}
        </span>
      </Link>
    </Reveal>
  );
}
