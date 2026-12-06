import { Breadcrumb } from "../components/Breadcrumb";
import { Faq } from "../components/guide/Faq";
import { GuideBlock } from "../components/guide/GuideBlock";
import { GuideHeading } from "../components/guide/GuideHeading";
import { Header } from "../components/Header";
import { PageTitle } from "../components/PageTitle";
import { Wrap } from "../components/Wrap";
import { type GuideSection, guidePage as text } from "../content/guide";
import { pageMeta } from "../lib/meta";

export const meta = () => pageMeta(text.meta);

const blockKey = (block: GuideSection["blocks"][number]) =>
  block.kind === "p" ? block.text : block.kind === "list" ? block.items.join() : block.head.join();

const toc = [
  ...text.sections.map((section) => ({ id: section.id, label: section.toc })),
  { id: text.member.id, label: text.member.title },
  { id: text.faq.id, label: text.faq.title },
];

export default function EcGuide() {
  return (
    <>
      <Header />
      <main className="pb-foot">
        <Wrap>
          <Breadcrumb items={[{ label: text.title }]} />
          <PageTitle>{text.title}</PageTitle>
          <div className="mt-3 grid grid-cols-side items-start gap-lay-wide max-md:grid-cols-one">
            <nav
              className="sticky top-21 max-md:static max-md:flex max-md:flex-wrap max-md:gap-1.5"
              aria-label={text.tocLabel}
            >
              {toc.map((item) => (
                <a
                  key={item.id}
                  className="block border-b border-line py-2.5 font-en text-11 tracking-12 uppercase max-md:border max-md:px-3 max-md:py-1.5"
                  href={`#${item.id}`}
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <div>
              {text.sections.map((section, i) => (
                <section key={section.id} id={section.id}>
                  <GuideHeading className={i === 0 ? "pt-0" : undefined}>
                    {section.title}
                  </GuideHeading>
                  {section.blocks.map((block) => (
                    <GuideBlock key={blockKey(block)} block={block} />
                  ))}
                </section>
              ))}
              <section id={text.member.id}>
                <GuideHeading>{text.member.title}</GuideHeading>
                <p className="max-w-guide">{text.member.text}</p>
              </section>
              <section id={text.faq.id}>
                <GuideHeading>{text.faq.title}</GuideHeading>
                <Faq items={text.faq.items} mark={text.faq.mark} />
              </section>
            </div>
          </div>
        </Wrap>
      </main>
    </>
  );
}
