import { EDUCATION } from "@/lib/data";
import { buildIndex, isInProgress } from "@/lib/dispatch";
import { formatRange } from "@/lib/experience";

const Course = ({ course }: { course: string }) => {
  const [main, rest] = course.includes(" - ")
    ? [course.split(" - ")[0] + " —", course.split(" - ").slice(1).join(" - ")]
    : [course.split(" ")[0], course.split(" ").slice(1).join(" ")];
  return (
    <>
      {main} <i>{rest}</i>
    </>
  );
};

const IndexDiplomas = () => {
  const ranges = buildIndex();
  return (
    <section id="index" className="d-section" aria-label="Index and diplomas">
      <div className="d-wrap d-two">
        <div>
          <div className="d-head">
            <h2>
              <i>Index</i>
            </h2>
            <span className="d-head__num">§ 04 — Tools &amp; technologies</span>
          </div>
          <div className="d-index" data-index>
            {ranges.map((r) => (
              <div key={r.label} className="d-index__range">
                <p className="d-index__letter" aria-hidden="true">
                  {r.label}
                </p>
                <ul>
                  {r.entries.map((e) => (
                    <li key={e.name} className="d-ix">
                      <span>{e.daily ? <b className="d-ix__marker" data-marker>{e.name}</b> : e.name}</span>
                      <span className="d-ix__lead" aria-hidden="true" data-leader />
                      <span className="d-ix__ref">
                        <span className="sr-only">, </span>
                        {e.ref}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div>
          <div className="d-head">
            <h2>Diplomas</h2>
            <span className="d-head__num">§ 05</span>
          </div>
          <div className="d-dips">
            {EDUCATION.map((e) => {
              const ongoing = isInProgress(e.end);
              return (
                <article key={e.school} className="d-dip" data-anim="reveal">
                  <span className={ongoing ? "d-seal" : "d-seal d-seal--done"} data-stamp>
                    {ongoing ? (
                      <>
                        IN
                        <br />
                        PROGRESS
                        <br />★
                      </>
                    ) : (
                      <>
                        CLASS
                        <br />
                        OF
                        <br />
                        {e.end?.slice(0, 4)}
                      </>
                    )}
                  </span>
                  <p className="d-kicker">{formatRange(e.start, e.end)}</p>
                  <h3>
                    <Course course={e.course} />
                  </h3>
                  <p>{e.school}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default IndexDiplomas;
