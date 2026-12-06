import type { MetaDescriptor } from "react-router";
import { site } from "../content/site";

const OG_IMAGE = { width: 1200, height: 630 };

const [ogImage] = Object.values(
  import.meta.glob<string>("../media/desktop.png", {
    eager: true,
    import: "default",
    query: "?w=1200&h=630&fit=cover&position=top&format=jpg&quality=82",
  }),
);

type Page = { title: string; description?: string; slug?: string; noindex?: boolean };

const absolute = (path: string) => `${site.origin}${path}`;

export const pageMeta = ({ title, description, slug = "", noindex }: Page) => {
  const given = title.split("｜");
  const parts = given.length > 1 && given[given.length - 1] === site.name ? given.reverse() : given;
  const lead = description ?? site.pageDescription(parts[0], parts[parts.length - 1]);
  const fullTitle = [...site.titlePrefix, ...parts].join("｜");
  const summary = `${lead.replace(/。$/, "")}。${site.disclaimer}`;
  const url = absolute(`${site.home}${slug}`);
  const tags: MetaDescriptor[] = [
    { title: fullTitle },
    { name: "description", content: summary },
    { tagName: "link", rel: "canonical", href: url },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: site.siteName },
    { property: "og:title", content: fullTitle },
    { property: "og:description", content: summary },
    { property: "og:url", content: url },
    { property: "og:image", content: absolute(ogImage) },
    { property: "og:image:width", content: String(OG_IMAGE.width) },
    { property: "og:image:height", content: String(OG_IMAGE.height) },
    { property: "og:locale", content: site.locale },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "author", content: site.author },
  ];
  if (noindex) tags.push({ name: "robots", content: "noindex,follow" });
  return tags;
};
