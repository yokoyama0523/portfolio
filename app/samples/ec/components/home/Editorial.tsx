import { Link } from "react-router";
import { image } from "../../assets";
import { home } from "../../content/home";
import { revealChildren } from "../../ui";
import { Img } from "../Img";
import { eyebrow, photoTitle, textLink, veil, zoom } from "./ui";

export function Editorial() {
  return (
    <div
      className={`grid grid-cols-two gap-2 px-2 stagger-4 ${revealChildren} max-md:grid-cols-one max-md:px-0`}
    >
      {home.editorial.map((item) => (
        <Link
          key={item.id}
          className="group relative block aspect-3/4 overflow-hidden bg-stone text-w"
          to={item.to}
        >
          <Img
            className={`size-full object-cover ${zoom}`}
            image={image(item.image)}
            alt={item.alt}
          />
          <div className={veil} aria-hidden="true" />
          <div className="absolute inset-x-0 bottom-band grid justify-items-center gap-3 px-gut text-center">
            <p className={`${eyebrow} text-on-photo`}>{item.eyebrow}</p>
            <h2 className={photoTitle}>{item.title}</h2>
            <span className={`${textLink} mt-1`}>{item.link}</span>
          </div>
        </Link>
      ))}
    </div>
  );
}
