import { Img } from "~/samples/shared/Img";
import type { ImageAsset } from "~/samples/shared/images";
import { Lines } from "~/samples/shared/Lines";
import { crumbs } from "../content/chrome";
import { clinic } from "../content/clinic";
import { Crumbs } from "./Crumbs";
import { h1, pageHead, prose } from "./ui";

type Props = { title: string; lead: readonly string[]; image: ImageAsset; alt: string };

export function PageHead({ title, lead, image, alt }: Props) {
  return (
    <div className={pageHead}>
      <Crumbs items={[{ label: crumbs.home, to: clinic.paths.home }, { label: title }]} />
      <div className="mt-12 grid grid-cols-2 items-end gap-14 max-md:mt-8 max-md:grid-cols-1 max-md:gap-8">
        <div>
          <h1 className={`${h1} mb-5`}>{title}</h1>
          <p className={prose}>
            <Lines lines={lead} />
          </p>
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
