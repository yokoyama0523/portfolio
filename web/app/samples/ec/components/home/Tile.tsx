import { Link } from "react-router";
import { Img } from "~/samples/shared/Img";
import { image } from "../../assets";
import { reveal } from "../../ui";
import { photo, photoImage, textLink, tones } from "./ui";

type Props = { to: string; label: string; photo: string; tone: string; wide?: boolean };

const zoom = "transition-zoom duration-1600 ease-out-lux group-hover:scale-104";

export function Tile({ to, label, photo: name, tone, wide = false }: Props) {
  return (
    <Link className={`group relative block ${reveal}`} to={to}>
      <figure className={`${photo} ${tones[tone]} ${wide ? "aspect-4/5" : "aspect-3/4"}`}>
        <Img
          className={`${photoImage} ${zoom} ${wide ? "object-18" : ""}`}
          image={image(name)}
          alt=""
        />
      </figure>
      <span className="mt-4 block text-center">
        <span className={`${textLink} text-14 max-md:text-13`}>{label}</span>
      </span>
    </Link>
  );
}
