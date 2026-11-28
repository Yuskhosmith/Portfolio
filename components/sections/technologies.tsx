import { TechCard } from "@/components/ui/card";
import { GitHubIcon } from "@/components/icons";
import { TECHNOLOGIES } from "@/lib/data";

const Technologies = () => (
  <section className="section" aria-labelledby="tech-title">
    <h2 id="tech-title" className="section-title">
      Technologies I use
    </h2>
    <div className="flex flex-col space-y-6 mt-8">
      {TECHNOLOGIES.map((group) => (
        <div key={group.name} data-reveal>
          <h3 className="text-sm uppercase text-accent pb-2 mb-4 border-b border-accent">{group.name}</h3>
          <ul className="grid md:grid-cols-3 grid-cols-1 lg:grid-cols-4 gap-x-2 gap-y-2">
            {group.items.map((t) => (
              <TechCard
                key={t.name}
                name={t.name}
                src={t.src}
                invertOnDark={t.invertOnDark}
                icon={t.icon === "github" ? <GitHubIcon /> : undefined}
              />
            ))}
          </ul>
        </div>
      ))}
    </div>
  </section>
);

export default Technologies;
