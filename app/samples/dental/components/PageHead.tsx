import { crumbs } from "../content/chrome";
import { clinic } from "../content/clinic";
import type { ImageAsset } from "../lib/images";
import { Crumbs } from "./Crumbs";
import { Heading } from "./Heading";
import { Img } from "./Img";
import { Lines } from "./Lines";
import { Prose } from "./Prose";

type Props = { title: string; lead: readonly string[]; image: ImageAsset; alt: string };

export function PageHead({ title, lead, image, alt }: Props) {
  return (
    <div className="mx-auto max-w-content px-gutter pt-6">
      <Crumbs items={[{ label: crumbs.home, to: clinic.paths.home }, { label: title }]} />
      <div className="mt-12 grid grid-cols-2 items-end gap-14 max-md:mt-8 max-md:grid-cols-1 max-md:gap-8">
        <div>
          <Heading as="h1" size="h1" className="mb-5">
            {title}
          </Heading>
          <Prose>
            <Lines lines={lead} />
          </Prose>
        </div>
        <figure>
          <Img
            className="w-full rounded-box aspect-video object-cover"
            image={image}
            alt={alt}
            priority
          />
        </figure>
      </div>
    </div>
  );
}
