import { Link } from "react-router";
import { image } from "../../assets";
import { home } from "../../content/home";
import { Eyebrow } from "./Eyebrow";
import { PhotoTitle } from "./PhotoTitle";
import { TextLink } from "./TextLink";
import { Veil } from "./Veil";
import { ZoomImg } from "./ZoomImg";

export function Editorial() {
  return (
    <div className="reveal-children grid grid-cols-two gap-2 px-2 stagger-4 max-md:grid-cols-one max-md:px-0">
      {home.editorial.map((item) => (
        <Link
          key={item.id}
          className="group relative block aspect-3/4 overflow-hidden bg-stone text-w"
          to={item.to}
        >
          <ZoomImg image={image(item.image)} alt={item.alt} />
          <Veil />
          <div className="absolute inset-x-0 bottom-band grid justify-items-center gap-3 px-gut text-center">
            <Eyebrow className="text-on-photo">{item.eyebrow}</Eyebrow>
            <PhotoTitle>{item.title}</PhotoTitle>
            <TextLink className="mt-1">{item.link}</TextLink>
          </div>
        </Link>
      ))}
    </div>
  );
}
