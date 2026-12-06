import { wideImage } from "../../assets";
import { home } from "../../content/home";
import { Img } from "../Img";
import { Caption } from "./Caption";
import { Eyebrow } from "./Eyebrow";
import { PhotoTitle } from "./PhotoTitle";
import { TextLink } from "./TextLink";
import { Veil } from "./Veil";

const { band } = home;

export function Band() {
  return (
    <section
      className="reveal relative mt-home aspect-video max-h-hero min-h-band-photo overflow-hidden bg-ink text-w max-md:aspect-3/4"
      aria-labelledby="band-title"
    >
      <Img
        className="absolute inset-0 size-full object-cover"
        image={wideImage(band.image)}
        alt={band.alt}
      />
      <Veil />
      <Caption>
        <Eyebrow className="text-on-photo">{band.eyebrow}</Eyebrow>
        <PhotoTitle id="band-title">{band.title}</PhotoTitle>
        <p className="text-12.5 leading-cozy tracking-8 text-on-photo">{band.text}</p>
        <TextLink className="mt-1" to={band.to}>
          {band.link}
        </TextLink>
      </Caption>
    </section>
  );
}
