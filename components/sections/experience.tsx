import Card from "@/components/ui/card";
import { EDUCATION, EXPERIENCE } from "@/lib/data";

const Experience = () => (
  <section className="section scroll-mt-[100px] grid gap-x-8 gap-y-24 md:grid-cols-2" id="experience" data-reveal>
    <div>
      <h2 className="section-title">Experience</h2>
      <ul className="mt-4 grid gap-2">
        {EXPERIENCE.map((e) => (
          <li key={`${e.company}-${e.date}`}>
            <Card title={e.company} tagline={e.title} date={e.date} badge={e.employment} />
          </li>
        ))}
      </ul>
    </div>
    <div>
      <h2 className="section-title">Education</h2>
      <ul className="mt-4 grid gap-2">
        {EDUCATION.map((e) => (
          <li key={e.school}>
            <Card title={e.school} tagline={e.course} date={e.date} />
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Experience;
