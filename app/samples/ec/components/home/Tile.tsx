import { Link } from "react-router";
import { image } from "../../assets";
import { ZoomImg } from "./ZoomImg";

type Props = { to: string; label: string; photo: string };

export function Tile({ to, label, photo }: Props) {
  return (
    <Link className="group block" to={to}>
      <figure className="aspect-3/4 overflow-hidden bg-stone">
        <ZoomImg image={image(photo)} />
      </figure>
      <span className="mt-4 block text-center font-en text-11 tracking-20 uppercase">{label}</span>
    </Link>
  );
}
