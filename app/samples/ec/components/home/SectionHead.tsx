import { Eyebrow } from "./Eyebrow";
import { SectionTitle } from "./SectionTitle";

type Props = { id: string; title: string; kicker?: string; hint?: string };

export function SectionHead({ id, title, kicker, hint }: Props) {
  return (
    <div className="reveal mb-title grid justify-items-center gap-2.5 px-gut text-center">
      {kicker && <Eyebrow className="text-mute">{kicker}</Eyebrow>}
      <SectionTitle id={id}>{title}</SectionTitle>
      {hint && <p className="mt-1 text-11.5 tracking-8 text-mute">{hint}</p>}
    </div>
  );
}
