import type { Work } from "../../content/works";
import { worksPage } from "../../content/works";
import { Img } from "../Img";
import { Reveal } from "../Reveal";
import { SpecList } from "../site/SpecList";

export function WorkStory({ work }: { work: Work }) {
  const labels = worksPage.specLabels;
  const specs = [
    { term: labels.industry, detail: work.industry },
    { term: labels.material, detail: work.material },
    { term: labels.size, detail: work.size },
    { term: labels.tolerance, detail: work.tolerance },
    { term: labels.volume, detail: work.volume },
    { term: labels.process, detail: work.process.join("、") },
  ];
  return (
    <>
      <Reveal className="grid gap-12 px-gut lg:grid-cols-12">
        <div className="wipe-in aspect-4/5 overflow-hidden bg-steel lg:col-span-6">
          <Img
            image={work.image}
            alt={work.alt}
            priority
            className="grade zoom-settle size-full object-cover"
          />
        </div>
        <div className="grid content-end gap-10 lg:col-span-5 lg:col-start-8">
          <p className="font-min text-20 leading-body tracking-4">{work.summary}</p>
          <SpecList rows={specs} />
        </div>
      </Reveal>
      <div className="grid gap-16 px-gut py-sec lg:grid-cols-3 lg:gap-12">
        {work.story.map((part) => (
          <Reveal key={part.heading} className="rise-in border-t border-ink pt-8">
            <h2 className="font-min text-24 tracking-6">{part.heading}</h2>
            <p className="mt-6 text-15 leading-body tracking-4 text-ink-2">{part.body}</p>
          </Reveal>
        ))}
      </div>
    </>
  );
}
