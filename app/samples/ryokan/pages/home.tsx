import { Book } from "../components/home/Book";
import { Clock, type ClockFace } from "../components/home/Clock";
import { Header } from "../components/home/Header";
import { Hero } from "../components/home/Hero";
import { Hour } from "../components/home/Hour";
import { Rooms } from "../components/home/Rooms";
import { darkTones, home, type Tone } from "../content/home";
import type { ChromeHandle } from "../lib/chrome";
import { pageMeta } from "../lib/meta";
import { useActiveSection } from "../lib/useActiveSection";
import { cn } from "../lib/utils";

export const meta = () => pageMeta(home.meta);

export const handle: ChromeHandle = { text: "home" };

const tones: Record<Tone, string> = {
  t15: "tone-t15",
  t16: "tone-t16",
  t18: "tone-t18",
  t21: "tone-t21",
  t06: "tone-t06",
  t08: "tone-t08",
  t10: "tone-t10",
};

type Scene = { tone: Tone; clock: ClockFace };

const scenes: Record<string, Scene> = {
  ...Object.fromEntries(
    home.hours.map((hour) => [hour.id, { tone: hour.tone, clock: hour.clock }]),
  ),
  [home.rooms.id]: { tone: "t10", clock: null },
  [home.book.id]: { tone: "t10", clock: null },
};

const observe = { rootMargin: "-40% 0px -40% 0px" };
const first = home.hours[0];
const last = home.hours[home.hours.length - 1];

export default function RyokanHome() {
  const { active, refs } = useActiveSection<Scene>(
    scenes,
    { tone: first.tone, clock: first.clock },
    observe,
  );
  return (
    <div
      className={cn(
        "bg-tone text-fg transition-page duration-1400 motion-reduce:transition-none",
        tones[active.tone],
        darkTones.includes(active.tone) && "night",
      )}
    >
      <Header />
      <Clock face={active.clock} fallback={last.clock} />
      <main data-smooth-scroll>
        <Hero />
        {home.hours.map((hour, i) => (
          <Hour key={hour.id} hour={hour} flip={i % 2 === 0} sectionRef={refs[hour.id]} />
        ))}
        <Rooms sectionRef={refs[home.rooms.id]} />
        <Book sectionRef={refs[home.book.id]} />
      </main>
      <footer className="flex flex-wrap justify-between gap-x-10 gap-y-3 border-t border-line pt-12 pr-gut pb-16 pl-indent text-11 tracking-20 text-fg-2 max-lg:pl-gut">
        <div>{home.footer.note}</div>
        <div>{home.footer.union}</div>
      </footer>
    </div>
  );
}
