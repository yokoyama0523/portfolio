import { sampleMeta } from "~/samples/shared/meta";
import { Cta } from "../components/Cta";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";
import { MobileBar } from "../components/MobileBar";
import { PageHead } from "../components/PageHead";
import { ReserveTab } from "../components/ReserveTab";
import { Sentences } from "../components/Sentences";
import { h2, heading, prose } from "../components/ui";
import { treatmentPage as page, type Treatment, treatments } from "../content/treatments";

export const meta = () => sampleMeta("dental", page.meta);

const subTitle = `${heading} mt-11 mb-3.5 text-17 leading-relaxed`;

function TreatmentSection({ treatment }: { treatment: Treatment }) {
  return (
    <section
      className="scroll-mt-8 pb-20 not-first:border-t not-first:border-line not-first:pt-20 max-md:pb-16 max-md:not-first:pt-16"
      id={treatment.id}
      aria-labelledby={`${treatment.id}-title`}
    >
      <h2 id={`${treatment.id}-title`} className={`${h2} mb-2.5`}>
        {treatment.title}
      </h2>
      <p className="mb-6 font-min text-17 font-medium leading-body tracking-10">
        <Sentences text={treatment.summary} />
      </p>
      <p className={prose}>
        <Sentences text={treatment.text.join("")} />
      </p>
      <h3 className={subTitle}>{page.flowTitle}</h3>
      <ol className="border-b border-line">
        {treatment.steps.map((step, i) => (
          <li
            key={step.title}
            className="grid grid-cols-step items-center gap-3 border-t border-line py-3.5 text-14 leading-body max-md:grid-cols-step-md max-md:gap-x-2.5 max-md:gap-y-0.5"
          >
            <span
              className="font-min text-18 font-medium leading-normal text-sky"
              aria-hidden="true"
            >
              {i + 1}
            </span>
            <b className="font-min text-15 font-semibold leading-note tracking-10">{step.title}</b>
            <span className="text-ink-2 max-md:col-start-2">
              <Sentences text={step.text} />
            </span>
          </li>
        ))}
      </ol>
      <h3 className={subTitle}>{page.feeTitle}</h3>
      <table className="w-full border-collapse text-14 leading-note">
        <tbody>
          {treatment.fees.map((fee) => (
            <tr key={fee.item} className="border-t border-line last:border-b">
              <th
                scope="row"
                className="py-3.5 pr-6 text-left font-normal max-md:block max-md:py-0 max-md:pr-0 max-md:pt-3.5"
              >
                {fee.item}
              </th>
              <td className="py-3.5 text-right tabular-nums max-md:block max-md:py-0 max-md:pb-3.5 max-md:text-left max-md:font-medium">
                {fee.price}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {treatment.risks && (
        <>
          <h3 className={subTitle}>{page.riskTitle}</h3>
          <ul className="rounded-box bg-mist px-6 py-5 text-14 leading-body">
            {treatment.risks.map((risk) => (
              <li
                key={risk}
                className="relative pl-risk-pad not-first:mt-1.5 before:absolute before:top-risk-top before:left-0 before:h-px before:w-risk before:bg-ink"
              >
                <Sentences text={risk} />
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}

export default function DentalTreatment() {
  return (
    <>
      <Header onHome={false} />
      <main>
        <PageHead title={page.title} lead={page.lead} image={page.image} alt={page.alt} />
        <div className="mx-auto grid max-w-content grid-cols-side gap-18 px-gutter pt-26 max-md:grid-cols-1 max-md:gap-12 max-md:pt-16">
          <nav className="sticky top-8 self-start max-md:static" aria-label={page.indexLabel}>
            <ul className="border-t border-ink max-md:grid max-md:grid-cols-2 max-md:gap-x-5 max-md:gap-y-0">
              {treatments.map((treatment) => (
                <li key={treatment.id}>
                  <a
                    className="block border-b border-line py-3 text-14 leading-cozy hover:text-ink-2"
                    href={`#${treatment.id}`}
                  >
                    {treatment.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            {treatments.map((treatment) => (
              <TreatmentSection key={treatment.id} treatment={treatment} />
            ))}
          </div>
        </div>
        <Cta title={page.cta.title} text={page.cta.text} />
      </main>
      <Footer onHome={false} />
      <ReserveTab />
      <MobileBar onHome={false} />
    </>
  );
}
