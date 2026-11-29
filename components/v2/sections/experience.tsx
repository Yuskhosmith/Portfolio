import ShowMore from "@/components/v2/widgets/show-more";
import { EDUCATION, EXPERIENCE } from "@/lib/v2/data";
import { formatDuration, formatRange, groupExperience, type ExperienceGroup } from "@/lib/v2/experience";
import { cn } from "@/lib/utils";

const VISIBLE_ENTRIES = 4;

const Monogram = ({ name }: { name: string }) => (
  <div
    aria-hidden="true"
    className="grid h-10 w-10 shrink-0 place-items-center rounded-[10px] border border-border bg-background text-sm font-bold text-primary"
  >
    {name.charAt(0)}
  </div>
);

const Meta = ({ children }: { children: React.ReactNode }) => (
  <p className="mt-0.5 text-[13px] text-accent tabular-nums">{children}</p>
);

const Entry = ({ group }: { group: ExperienceGroup }) => {
  if (group.roles.length === 1) {
    const role = group.roles[0];
    return (
      <div className="flex gap-3.5 p-4 md:px-5">
        <Monogram name={group.company} />
        <div className="min-w-0">
          <h3 className="text-[15px] font-semibold text-text">{role.title}</h3>
          <p className="text-sm text-primary">
            {group.company}
            {role.employment && <span className="tag ml-2 align-[1px]">{role.employment}</span>}
          </p>
          <Meta>
            {formatRange(role.start, role.end)} · {formatDuration(role.start, role.end)}
          </Meta>
        </div>
      </div>
    );
  }

  return (
    <div className="flex gap-3.5 p-4 md:px-5">
      <Monogram name={group.company} />
      <div className="min-w-0 flex-1">
        <h3 className="text-[15px] font-semibold text-text">{group.company}</h3>
        <Meta>
          {group.employment && `${group.employment} · `}
          {formatDuration(group.start, group.end)}
        </Meta>
        <ol data-chain className="mt-3">
          {group.roles.map((role, i) => {
            const isLast = i === group.roles.length - 1;
            const isCurrent = role.end === null;
            return (
              <li key={`${role.title}-${role.start}`} className={cn("relative pl-6", !isLast && "pb-4")}>
                <span
                  data-chain-dot
                  aria-hidden="true"
                  className={cn(
                    "absolute left-[3px] top-[5px] h-[9px] w-[9px] rounded-full border-2",
                    isCurrent ? "border-text bg-text" : "border-accent bg-secondary",
                  )}
                />
                {!isLast && (
                  <span data-chain-line aria-hidden="true" className="absolute left-[7px] top-[18px] bottom-0.5 w-[1.5px] bg-border-strong" />
                )}
                <h4 className="text-[14.5px] font-semibold text-text">{role.title}</h4>
                <Meta>
                  {formatRange(role.start, role.end)} · {formatDuration(role.start, role.end)}
                </Meta>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
};

const Experience = () => {
  const groups = groupExperience(EXPERIENCE);

  return (
    <section
      id="experience"
      className="section scroll-mt-[100px] grid items-start gap-x-4 gap-y-16 md:grid-cols-2"
    >
      <div data-anim="reveal">
        <h2 className="section-title mb-3.5">Experience</h2>
        <ShowMore initial={VISIBLE_ENTRIES} label="Work experience">
          {groups.map((group) => (
            <Entry key={`${group.company}-${group.start}`} group={group} />
          ))}
        </ShowMore>
      </div>
      <div data-anim="reveal">
        <h2 className="section-title mb-3.5">Education</h2>
        <ul className="card-base !p-0 !gap-0 divide-y divide-border overflow-hidden">
          {EDUCATION.map((e) => (
            <li key={e.school} className="flex gap-3.5 p-4 md:px-5">
              <Monogram name={e.school} />
              <div className="min-w-0">
                <h3 className="text-[15px] font-semibold text-text">{e.school}</h3>
                <p className="text-sm text-primary">{e.course}</p>
                <Meta>{formatRange(e.start, e.end)}</Meta>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Experience;
