import { useState } from "react";
import { toast } from "sonner";
import { useCart } from "../cart/CartContext";
import { Bean } from "../components/home/Bean";
import { Brew } from "../components/home/Brew";
import { Drawer } from "../components/home/Drawer";
import { Header } from "../components/home/Header";
import { Hero } from "../components/home/Hero";
import { Shop } from "../components/home/Shop";
import { Subscription } from "../components/home/Subscription";
import { Visual } from "../components/home/Visual";
import { home, type Scene, type Tone } from "../content/home";
import { type ProductId, products } from "../content/store";
import type { ChromeHandle } from "../lib/chrome";
import { pageMeta } from "../lib/meta";
import { useActiveSection } from "../lib/useActiveSection";
import { cn } from "../lib/utils";

export const meta = () => pageMeta(home.meta);

export const handle: ChromeHandle = { text: "home" };

const roasts: Record<Tone, string> = {
  r1: "roast-r1",
  r2: "roast-r2",
  r3: "roast-r3",
  r4: "roast-r4",
  r5: "roast-r5",
  r6: "roast-r6",
};

const observe = { rootMargin: "-45% 0px -45% 0px" };

const scenes: Record<string, Scene> = {
  hero: home.hero.scene,
  ...Object.fromEntries(home.beans.map((bean) => [bean.id, bean.scene])),
  [home.subscription.id]: home.subscription.scene,
  [home.brew.id]: home.brew.scene,
  [home.shop.id]: home.shop.scene,
};

export default function CoffeeHome() {
  const { active, refs } = useActiveSection<Scene>(scenes, home.hero.scene, observe);
  const { change } = useCart();
  const [open, setOpen] = useState(false);

  const add = (id: ProductId) => {
    change(id, 1);
    toast(home.added(products[id].name));
  };

  return (
    <>
      <Header onOpenCart={() => setOpen(true)} />
      <div
        className={cn(
          "grid min-h-screen grid-cols-page max-md:grid-cols-one max-md:pt-13.5",
          roasts[active.tone],
        )}
      >
        <Visual scene={active} />
        <main className="px-gut" data-smooth-scroll>
          <Hero sectionRef={refs.hero} />
          {home.beans.map((bean, index) => (
            <Bean
              key={bean.id}
              bean={bean}
              index={index}
              sectionRef={refs[bean.id]}
              onAdd={() => add(bean.id)}
            />
          ))}
          <Subscription sectionRef={refs[home.subscription.id]} />
          <Brew sectionRef={refs[home.brew.id]} />
          <Shop sectionRef={refs[home.shop.id]} />
        </main>
      </div>
      <Drawer open={open} onOpenChange={setOpen} />
    </>
  );
}
