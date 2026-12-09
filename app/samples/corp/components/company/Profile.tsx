import { companyPage } from "../../content/company";
import { Reveal } from "../Reveal";
import { SpecList } from "../site/SpecList";

export function Profile() {
  return (
    <section aria-labelledby="profile-title" className="px-gut pb-sec">
      <div className="grid gap-12 lg:grid-cols-12">
        <h2
          id="profile-title"
          className="font-min text-head leading-head font-medium tracking-2 lg:col-span-4"
        >
          {companyPage.profileTitle}
        </h2>
        <Reveal className="rise-in lg:col-span-8">
          <SpecList rows={companyPage.profile} />
        </Reveal>
      </div>
    </section>
  );
}
