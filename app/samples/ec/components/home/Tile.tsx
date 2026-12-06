import { Link } from "react-router";
import { image } from "../../assets";
import { Img } from "../Img";
import { zoom } from "./ui";

type Props = { to: string; label: string; photo: string };

export function Tile({ to, label, photo }: Props) {
  return (
    <Link className="group block" to={to}>
      <figure className="aspect-3/4 overflow-hidden bg-stone">
        <Img className={`size-full object-cover ${zoom}`} image={image(photo)} alt="" />
      </figure>
      <span className="mt-4 block text-center font-en text-11 tracking-20 uppercase">{label}</span>
    </Link>
  );
}
