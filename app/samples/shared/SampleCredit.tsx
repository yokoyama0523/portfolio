import "@fontsource-variable/outfit";
import "@fontsource/m-plus-rounded-1c/300.css";
import { site } from "~/config";
import { samples } from "~/samples/catalog";
import { SakuraPetals } from "~/site/components/SakuraMark";
import { layoutCopy } from "~/site/data/layout";
import { sampleCopy } from "./copy";

const text = sampleCopy.credit;
const footer = layoutCopy.footer;

const link = "w-fit credit-link";
const title = `text-credit-md tracking-credit-wide text-credit-ink ${link}`;
const small = "text-credit-xs tracking-credit-wide text-credit-mute";

export function SampleCredit({ note }: { note?: string }) {
  const notes = [text.notice, note, text.analytics].filter(Boolean);
  return (
    <aside
      className="relative z-5 border-t border-credit-line bg-credit-paper pt-24 credit-font tracking-credit text-credit-charcoal antialiased credit-wide:pt-32"
      aria-label={text.label}
    >
      <div className="credit-wrap @container">
        <div className="grid gap-12 text-credit-sm tracking-credit-wide @credit-mid:grid-cols-credit-mid @credit-full:grid-cols-credit">
          <div>
            <a href={footer.works.href} className={title}>
              {footer.works.title}
            </a>
            <ul className="mt-5 grid grid-cols-credit-list gap-x-6 gap-y-2">
              {samples.map((sample) => (
                <li key={sample.id}>
                  <a href={sample.path} className={link}>
                    {sample.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          {footer.groups.map((group) => (
            <div key={group.title}>
              <a href={group.href} className={title}>
                {group.title}
              </a>
              <ul className="mt-5 grid gap-2">
                {group.links.map((item) => (
                  <li key={item.href}>
                    <a href={item.href} className={link}>
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <p className="text-credit-md tracking-credit-wide text-credit-ink">
              {footer.contact.title}
            </p>
            <ul className="mt-5 grid gap-2">
              {footer.contact.links.map((item) => (
                <li key={item.href}>
                  <a href={item.href} target="_blank" rel="noopener" className={link}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="text-credit-xs leading-credit-note text-credit-mute @credit-mid:col-span-full @credit-full:col-span-1">
            {notes.map((line, i) => (
              <p key={line} className={i > 0 ? "mt-2" : undefined}>
                {line}
              </p>
            ))}
          </div>
        </div>
        <div className="mt-20 flex items-end justify-between border-t border-credit-line pt-8 credit-pad credit-wide:items-center">
          <div className="flex flex-col gap-2 credit-wide:flex-row credit-wide:items-center credit-wide:gap-5">
            <a
              href={site.paths.home}
              className="inline-flex items-center gap-2 text-credit-charcoal"
              aria-label={text.home(site.brand)}
            >
              <svg viewBox="-12 -12 24 24" className="size-5.5" aria-hidden="true">
                <SakuraPetals centerClassName="fill-credit-paper" />
              </svg>
              <span className="font-credit-brand text-credit-brand font-medium tracking-credit-brand">
                {site.brandMark.base}
                <span className="relative -top-credit-raise ml-credit-nudge text-credit-exponent font-credit-exponent">
                  {site.brandMark.exponent}
                </span>
              </span>
            </a>
            <p className={small}>{footer.tagline}</p>
          </div>
          <p className={small}>{footer.copyright}</p>
        </div>
      </div>
    </aside>
  );
}
