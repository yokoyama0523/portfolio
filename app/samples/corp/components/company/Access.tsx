import { companyPage } from "../../content/company";
import { Img } from "../Img";
import { Reveal } from "../Reveal";
import { SpecList } from "../site/SpecList";

export function Access() {
  return (
    <section aria-labelledby="access-title" className="px-gut py-sec">
      <h2 id="access-title" className="font-min text-head leading-head font-medium tracking-2">
        {companyPage.accessTitle}
      </h2>
      <div className="mt-14 grid gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <div className="wipe-in aspect-16/10 overflow-hidden bg-steel">
            <Img
              image={companyPage.accessImage}
              alt={companyPage.accessAlt}
              className="grade zoom-settle size-full object-cover"
            />
          </div>
        </Reveal>
        <div className="lg:col-span-5">
          <SpecList rows={companyPage.access} />
        </div>
      </div>
    </section>
  );
}
