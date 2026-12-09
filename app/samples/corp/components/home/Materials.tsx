import { PauseIcon, PlayIcon } from "lucide-react";
import { useState } from "react";
import { home } from "../../content/home";
import { Button } from "../ui/button";

const { materials } = home;

const copies = ["first", "second"] as const;

export function Materials() {
  const [paused, setPaused] = useState(false);
  return (
    <section
      id={materials.id}
      aria-labelledby="materials-title"
      className="flex items-center border-b border-on-dark-4 bg-ink text-white"
    >
      <h2
        id="materials-title"
        className="flex shrink-0 items-center self-stretch border-r border-on-dark-4 py-5 pr-6 pl-gut text-11 tracking-10 text-on-dark-3"
      >
        {materials.label}
      </h2>
      <div className="relative min-w-0 flex-1 overflow-hidden py-5">
        <ul className="flex flex-wrap gap-x-8 gap-y-1 px-6 font-min text-17 tracking-6 motion-safe:sr-only">
          {materials.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <div
          aria-hidden="true"
          data-paused={paused}
          className="flex w-max font-min text-17 tracking-6 marquee-track motion-reduce:hidden"
        >
          {copies.map((copy) => (
            <span key={copy} className="flex shrink-0 items-center">
              {materials.items.map((item) => (
                <span key={item} className="flex items-center gap-8 pr-8">
                  <span className="h-3 w-px bg-sky" />
                  {item}
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
      <Button
        variant="ghost"
        size="icon"
        aria-label={paused ? materials.play : materials.pause}
        onClick={() => setPaused((value) => !value)}
        className="mr-gut-sm ml-2 shrink-0 rounded-none text-on-dark-3 hover:bg-transparent hover:text-white motion-reduce:hidden"
      >
        {paused ? <PlayIcon /> : <PauseIcon />}
      </Button>
    </section>
  );
}
