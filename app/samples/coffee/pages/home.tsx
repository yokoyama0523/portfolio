import { useCallback, useState } from "react";
import { cx } from "~/samples/shared/cx";
import { sampleMeta } from "~/samples/shared/meta";
import { Toast } from "~/samples/shared/Toast";
import { useActiveSection } from "~/samples/shared/useActiveSection";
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

export const meta = () => sampleMeta("coffee", home.meta);

export const handle = { root: "palt font-jp text-13 leading-loose" };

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
  const [toast, setToast] = useState({ message: "", stamp: 0 });
  const close = useCallback(() => setOpen(false), []);

  const add = (id: ProductId) => {
    change(id, 1);
    setToast({ message: home.added(products[id].name), stamp: Date.now() });
  };

  return (
    <>
      <Header onOpenCart={() => setOpen(true)} />
      <div
        className={cx(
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
      <Drawer open={open} onClose={close} />
      <Toast
        message={toast.message}
        stamp={toast.stamp}
        className="pointer-events-none fixed bottom-7 left-1/2 z-42 -translate-x-1/2 translate-y-5 rounded-pill bg-fg px-4.5 py-2.5 text-12 text-white opacity-0 transition-all duration-400 data-on:translate-y-0 data-on:opacity-100 motion-reduce:transition-none"
      />
    </>
  );
}
