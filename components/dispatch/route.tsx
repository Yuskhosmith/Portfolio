import { EXPERIENCE } from "@/lib/data";
import { buildRoute, ROUTE } from "@/lib/dispatch";
import { formatDuration, formatRange, groupExperience } from "@/lib/experience";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const monthLabel = (ym: string) => `${MONTHS[Number(ym.slice(5, 7)) - 1]} ${ym.slice(0, 4)}`;

const RouteMap = () => {
  const { lines, gaps, years, height, nowX } = buildRoute();
  const bottom = height - 30;

  return (
    <svg viewBox={`0 0 ${ROUTE.width} ${height}`} width={ROUTE.width} height={height} aria-hidden="true" data-route>
      {years.map((y) => (
        <g key={y.year}>
          <line className="r-grid" x1={y.x} y1={16} x2={y.x} y2={bottom} />
          <text className="r-year" x={y.x + 6} y={bottom + 18}>
            {y.year}
          </text>
        </g>
      ))}

      {gaps.map((g) => (
        <g key={g.key} data-route-label>
          <line className="r-gap" x1={g.x1} y1={g.y} x2={g.x2} y2={g.y} />
          <text className="r-gap-label" x={(g.x1 + g.x2) / 2} y={g.y + 24} textAnchor="middle">
            {g.months} MO GAP
          </text>
        </g>
      ))}

      {lines.map((l) => (
        <g key={l.key}>
          {l.current ? (
            <rect className="r-line--cur" x={l.x1} y={l.y - 7} width={l.x2 - l.x1} height={14} rx={7} data-route-line />
          ) : (
            <line className={l.partTime ? "r-line r-line--pt" : "r-line"} x1={l.x1} y1={l.y} x2={l.x2} y2={l.y} data-route-line />
          )}
          <circle className="r-stop" cx={l.x1} cy={l.y} r={7} data-route-stop />
          {l.current ? (
            <circle className="r-now" cx={nowX} cy={l.y} r={7} data-route-stop />
          ) : (
            <circle className="r-stop" cx={l.x2} cy={l.y} r={7} data-route-stop />
          )}
          {l.interchanges.map((x) => (
            <g key={x} data-route-stop>
              <circle className="r-stop r-stop--ix" cx={x} cy={l.y} r={11} />
              <circle className="r-dot" cx={x} cy={l.y} r={4} />
            </g>
          ))}
          <g data-route-label>
            <text className="r-company" x={l.x1} y={l.y - 20}>
              {l.company}
            </text>
            <text className="r-role" x={l.x1} y={l.y + 28}>
              {l.label.toUpperCase()}
            </text>
          </g>
        </g>
      ))}
    </svg>
  );
};

const Stops = () => {
  const groups = groupExperience(EXPERIENCE);
  return (
    <ol className="d-stops" aria-label="Work experience, newest first">
      {groups.map((g) => (
        <li
          key={`${g.company}-${g.start}`}
          className="d-stop"
          data-current={g.end === null}
          data-pt={g.employment === "Part-time"}
        >
          <h3>{g.company}</h3>
          <small>
            {[g.employment, formatDuration(g.start, g.end)].filter(Boolean).join(" · ")}
          </small>
          <ol>
            {g.roles.map((r) => (
              <li key={`${r.title}-${r.start}`}>
                {r.title}
                <small>{formatRange(r.start, r.end)}</small>
              </li>
            ))}
          </ol>
        </li>
      ))}
    </ol>
  );
};

const Route = () => {
  const groups = groupExperience(EXPERIENCE);
  const current = groups.find((g) => g.end === null);
  const role = current?.roles[0];

  return (
    <section id="route" className="d-section" aria-labelledby="route-title">
      <div className="d-wrap">
        <div className="d-head">
          <h2 id="route-title">
            The <i>route</i>
          </h2>
          <span className="d-head__num">
            § 03 — Experience, {groups[groups.length - 1].start.slice(0, 4)} → now
          </span>
        </div>
        <div className="d-map">
          <RouteMap />
          <Stops />
          <ul className="d-legend" aria-hidden="true">
            <li>
              <i className="d-legend__ft" />
              Full-time
            </li>
            <li>
              <i className="d-legend__pt" />
              Part-time
            </li>
            <li>
              <i className="d-legend__cur" />
              Current line
            </li>
            <li>
              <i className="d-legend__ix" />
              Interchange — promoted, same company
            </li>
          </ul>
        </div>
        {current && role && (
          <div className="d-arrive" data-anim="reveal">
            <span className="d-flap" data-flap="NOW ARRIVING" aria-hidden="true">
              NOW ARRIVING
            </span>
            <p className="d-arrive__name">
              <span className="sr-only">Now arriving: </span>
              {current.company} — <i>{role.title}</i>
            </p>
            <p className="d-kicker">
              {monthLabel(role.start)} → · {current.employment ?? "Full-time"} ·{" "}
              {formatDuration(current.start, null)} on this line
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Route;
