import { Link } from "react-router";
import { wideImage } from "../../assets";
import { home } from "../../content/home";
import { reveal } from "../../ui";
import { Img } from "../Img";
import { caption, eyebrow, photoText, photoTitle, textLink, veil } from "./ui";

const { band } = home;

export function Band() {
  return (
    <section
      className={`relative mt-home aspect-video max-h-hero min-h-band-photo overflow-hidden bg-ink text-w max-md:aspect-3/4 ${reveal}`}
      aria-labelledby="band-title"
    >
      <Img
        className="absolute inset-0 size-full object-cover"
        image={wideImage(band.image)}
        alt={band.alt}
      />
      <div className={veil} aria-hidden="true" />
      <div className={caption}>
        <p className={`${eyebrow} text-on-photo`}>{band.eyebrow}</p>
        <h2 id="band-title" className={photoTitle}>
          {band.title}
        </h2>
        <p className={photoText}>{band.text}</p>
        <Link className={`${textLink} mt-1`} to={band.to}>
          {band.link}
        </Link>
      </div>
    </section>
  );
}
