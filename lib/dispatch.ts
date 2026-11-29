import { EDUCATION, EXPERIENCE, TECHNOLOGIES } from "@/lib/data";
import { groupExperience, nowIndex, toIndex, type ExperienceGroup } from "@/lib/experience";

const TIME_ZONE = "Africa/Lagos";

const ROMAN: [number, string][] = [
  [10, "X"],
  [9, "IX"],
  [5, "V"],
  [4, "IV"],
  [1, "I"],
];

const roman = (n: number) => {
  let out = "";
  for (const [v, s] of ROMAN) {
    while (n >= v) {
      out += s;
      n -= v;
    }
  }
  return out;
};

export const ESTABLISHED = Math.min(...EXPERIENCE.map((e) => Number(e.start.slice(0, 4))));

export function edition(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: TIME_ZONE, year: "numeric", month: "numeric", day: "numeric" })
    .formatToParts(date)
    .reduce<Record<string, number>>((acc, p) => (p.type === "literal" ? acc : { ...acc, [p.type]: Number(p.value) }), {});
  const dayOfYear = Math.round((Date.UTC(parts.year, parts.month - 1, parts.day) - Date.UTC(parts.year, 0, 0)) / 864e5);
  return {
    volume: roman(parts.year - ESTABLISHED + 1),
    number: dayOfYear,
    date: new Intl.DateTimeFormat("en-GB", {
      timeZone: TIME_ZONE,
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(date),
  };
}

export const currentRole = () => EXPERIENCE.find((e) => e.end === null);

export const currentStudy = () => {
  const now = nowIndex();
  return EDUCATION.find((e) => toIndex(e.start) <= now && (e.end === null || toIndex(e.end) >= now));
};

export const isInProgress = (end: string | null) => end === null || toIndex(end) >= nowIndex();

export type RouteLine = {
  key: string;
  company: string;
  label: string;
  lane: number;
  x1: number;
  x2: number;
  y: number;
  current: boolean;
  partTime: boolean;
  interchanges: number[];
  group: ExperienceGroup;
};

export type RouteGap = { key: string; x1: number; x2: number; y: number; months: number };

export const ROUTE = { width: 1206, padX: 20, top: 70, laneGap: 92, bottom: 46 };

const SERIF_CHAR = 9.6;
const MONO_CHAR = 7.4;

export function buildRoute() {
  const groups = groupExperience(EXPERIENCE).reverse();
  const now = nowIndex();
  const first = Math.floor(toIndex(groups[0].start) / 12) * 12;
  const lastMonth = Math.max(now, ...groups.map((g) => (g.end ? toIndex(g.end) : now)));
  const axisEnd = Math.max(Math.floor(lastMonth / 12) * 12 + 11, lastMonth + 1);
  const span = axisEnd + 1 - first;
  const px = (m: number) => ROUTE.padX + ((m - first) / span) * (ROUTE.width - ROUTE.padX * 2);

  const laneEnds: number[] = [];
  const laneOf = new Map<string, number>();
  const lines: RouteLine[] = groups.map((group) => {
    const start = toIndex(group.start);
    const end = group.end ? toIndex(group.end) : now;
    const roles = [...group.roles].reverse();
    const label = roles.map((r) => r.title).join(" → ");
    const x1 = px(start);
    const x2 = px(end + 1) - 4;
    const reach = Math.max(x2, x1 + group.company.length * SERIF_CHAR, x1 + label.length * MONO_CHAR);

    const preferred = laneOf.get(group.company);
    const free = (lane: number) => (laneEnds[lane] ?? -Infinity) + 18 < x1;
    let lane = preferred !== undefined && free(preferred) ? preferred : 0;
    while (!free(lane)) lane++;
    laneEnds[lane] = reach;
    laneOf.set(group.company, lane);

    return {
      key: `${group.company}-${group.start}`,
      company: group.company,
      label,
      lane,
      x1,
      x2,
      y: ROUTE.top + lane * ROUTE.laneGap,
      current: group.end === null,
      partTime: group.employment === "Part-time",
      interchanges: roles.slice(1).map((r) => px(toIndex(r.start))),
      group,
    };
  });

  const gaps: RouteGap[] = [];
  lines.forEach((line, i) => {
    const prev = lines.slice(0, i).reverse().find((l) => l.lane === line.lane);
    if (!prev || prev.company !== line.company || !prev.group.end) return;
    gaps.push({
      key: `gap-${line.key}`,
      x1: prev.x2 + 12,
      x2: line.x1 - 12,
      y: line.y,
      months: toIndex(line.group.start) - toIndex(prev.group.end) - 1,
    });
  });

  const years = [];
  for (let m = first; m <= axisEnd; m += 12) years.push({ year: m / 12, x: px(m) });

  const lanes = Math.max(...lines.map((l) => l.lane)) + 1;
  const height = ROUTE.top + (lanes - 1) * ROUTE.laneGap + ROUTE.bottom + 40;

  return { lines, gaps, years, height, nowX: px(now + 1) - 4 };
}

export type IndexEntry = { name: string; ref: string; daily: boolean };

const sortKey = (name: string) => name.replace(/^[^a-z0-9]+/i, "");
const initial = (name: string) => sortKey(name)[0].toUpperCase();

export function buildIndex(perRange = 5) {
  const entries: IndexEntry[] = TECHNOLOGIES.flatMap((g) => g.items)
    .map((t) => ({ name: t.name, ref: t.daily ? "daily" : t.kind, daily: Boolean(t.daily) }))
    .sort((a, b) => sortKey(a.name).localeCompare(sortKey(b.name), "en", { sensitivity: "base" }));

  const ranges: { label: string; entries: IndexEntry[] }[] = [];
  let bucket: IndexEntry[] = [];
  const close = () => {
    if (!bucket.length) return;
    const a = initial(bucket[0].name);
    const b = initial(bucket[bucket.length - 1].name);
    ranges.push({ label: a === b ? a : `${a}–${b}`, entries: bucket });
    bucket = [];
  };
  entries.forEach((entry, i) => {
    bucket.push(entry);
    const next = entries[i + 1];
    if (bucket.length >= perRange && next && initial(next.name) !== initial(entry.name)) close();
  });
  close();
  return ranges;
}
