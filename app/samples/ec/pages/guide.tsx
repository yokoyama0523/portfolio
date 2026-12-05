import { sampleMeta } from "~/samples/shared/meta";
import { Breadcrumb } from "../components/Breadcrumb";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";
import { type GuideSection, guidePage as text } from "../content/guide";
import { title, wrap } from "../ui";

const heading = "mb-3.5 text-18 font-medium tracking-4";
const sectionHead = `${heading} pt-10`;
const paragraph = "max-w-guide";
const cell = "border border-line px-2.5 py-2 text-left";

export const meta = () => sampleMeta("ec", text.meta);

const blockKey = (block: GuideSection["blocks"][number]) =>
  block.kind === "p" ? block.text : block.kind === "list" ? block.items.join() : block.head.join();

function Block({ block }: { block: GuideSection["blocks"][number] }) {
  if (block.kind === "p") return <p className={paragraph}>{block.text}</p>;
  if (block.kind === "list")
    return (
      <ul className="list-disc pl-list">
        {block.items.map((item) => (
          <li key={item} className="my-1 max-w-guide">
            {item}
          </li>
        ))}
      </ul>
    );
  return (
    <table className="my-2.5 w-full max-w-panel border-collapse text-12.5">
      <thead>
        <tr>
          {block.head.map((head) => (
            <th key={head} className={`${cell} bg-bg font-medium`}>
              {head}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {block.rows.map((row) => (
          <tr key={row[0]}>
            {row.map((value, i) => (
              <td key={`${row[0]}-${block.head[i]}`} className={cell}>
                {value}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

const toc = [
  ...text.sections.map((section) => ({ id: section.id, label: section.toc })),
  { id: text.member.id, label: text.member.title },
  { id: text.faq.id, label: text.faq.title },
];

export default function EcGuide() {
  return (
    <>
      <Header />
      <main className={wrap}>
        <Breadcrumb items={[{ label: text.title }]} />
        <h1 className={title}>{text.title}</h1>
        <div className="mt-3 grid grid-cols-side items-start gap-lay-wide max-md:grid-cols-one">
          <nav
            className="sticky top-21 max-md:static max-md:flex max-md:flex-wrap max-md:gap-1.5"
            aria-label={text.tocLabel}
          >
            {toc.map((item) => (
              <a
                key={item.id}
                className="block border-b border-line py-2 text-12.5 max-md:border max-md:px-3 max-md:py-1.5"
                href={`#${item.id}`}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div>
            {text.sections.map((section, i) => (
              <section key={section.id} id={section.id}>
                <h2 className={i === 0 ? heading : sectionHead}>{section.title}</h2>
                {section.blocks.map((block) => (
                  <Block key={blockKey(block)} block={block} />
                ))}
              </section>
            ))}
            <section id={text.member.id}>
              <h2 className={sectionHead}>{text.member.title}</h2>
              <p className={paragraph}>
                {text.member.before}
                <b className="font-medium">{text.member.code}</b>
                {text.member.after}
              </p>
            </section>
            <section id={text.faq.id}>
              <h2 className={sectionHead}>{text.faq.title}</h2>
              {text.faq.items.map((item) => (
                <details key={item.q} className="border-b border-line">
                  <summary className="cursor-pointer list-none py-3 font-medium">
                    <span className="text-mute">Q. </span>
                    {item.q}
                  </summary>
                  <div className="pb-3.5 text-body-soft">{item.a}</div>
                </details>
              ))}
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
