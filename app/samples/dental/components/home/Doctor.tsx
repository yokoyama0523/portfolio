import { home } from "../../content/home";
import { Heading } from "../Heading";
import { Img } from "../Img";
import { Lines } from "../Lines";
import { Prose } from "../Prose";
import { Section } from "../Section";
import { SectionTitle } from "../SectionTitle";
import { Sentences } from "../Sentences";

const { doctor, staff } = home;
const portrait = "w-full rounded-box aspect-4/5 object-cover object-face";

export function Doctor() {
  return (
    <Section id={doctor.id} aria-labelledby="doctor-title">
      <div className="grid grid-cols-doctor items-start gap-18 max-md:grid-cols-1 max-md:gap-9">
        <figure className="max-md:max-w-portrait">
          <Img className={portrait} image={doctor.image} alt={doctor.alt} />
        </figure>
        <div>
          <SectionTitle id="doctor-title">{doctor.title}</SectionTitle>
          <Prose>
            <Lines lines={doctor.message} />
          </Prose>
          <p className="mt-8 font-min text-22 font-semibold leading-normal tracking-20">
            <small className="block font-got text-12 font-normal leading-note tracking-10 text-ink-2">
              {doctor.role}
            </small>
            {doctor.name}
          </p>
          <ul className="mt-4.5 border-t border-line pt-4 text-13 leading-loose text-ink-2">
            {doctor.career.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mt-28 max-md:mt-20">
        <Heading as="h3" size="free" className="mb-7 text-22 leading-relaxed">
          {staff.title}
        </Heading>
        <div className="grid grid-cols-staff items-start gap-14 max-md:grid-cols-1 max-md:gap-9">
          <figure className="max-md:max-w-portrait">
            <Img className={portrait} image={staff.image} alt={staff.alt} />
          </figure>
          <ul>
            {staff.items.map((item) => (
              <li key={item.name} className="border-t border-line py-5.5 last:border-b">
                <p className="mb-1.5 font-min text-18 font-semibold leading-normal tracking-16">
                  <small className="block font-got text-12 font-normal leading-note tracking-10 text-ink-2">
                    {item.role}
                  </small>
                  {item.name}
                </p>
                <p className="text-14 leading-body text-ink-2">
                  <Sentences text={item.text} />
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
