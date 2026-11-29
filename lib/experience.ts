import type { Employment, Experience } from "@/lib/data";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export const toIndex = (ym: string) => {
  const [y, m] = ym.split("-").map(Number);
  return y * 12 + (m - 1);
};

export const nowIndex = () => {
  const d = new Date();
  return d.getFullYear() * 12 + d.getMonth();
};

const label = (i: number) => `${MONTHS[i % 12]} ${Math.floor(i / 12)}`;

export function formatRange(start: string, end: string | null) {
  const s = toIndex(start);
  if (end === null) return `${label(s)} – Present`;
  const e = toIndex(end);
  if (Math.floor(s / 12) === Math.floor(e / 12)) {
    return s === e ? label(s) : `${MONTHS[s % 12]} – ${label(e)}`;
  }
  return `${label(s)} – ${label(e)}`;
}

export function formatDuration(start: string, end: string | null) {
  const months = (end === null ? nowIndex() : toIndex(end)) - toIndex(start) + 1;
  const y = Math.floor(months / 12);
  const m = months % 12;
  const parts = [];
  if (y) parts.push(`${y} yr${y > 1 ? "s" : ""}`);
  if (m || !y) parts.push(`${m || 1} mo${m > 1 ? "s" : ""}`);
  return parts.join(" ");
}

export type ExperienceGroup = {
  company: string;
  employment?: Employment;
  start: string;
  end: string | null;
  roles: Experience[];
};

export function groupExperience(items: Experience[]): ExperienceGroup[] {
  const groups: ExperienceGroup[] = [];
  for (const role of items) {
    const last = groups[groups.length - 1];
    const gap = last && role.end !== null ? toIndex(last.start) - toIndex(role.end) : Infinity;
    if (last && last.company === role.company && gap >= 0 && gap <= 1) {
      last.roles.push(role);
      last.start = role.start;
      if ((last.employment ?? "Full-time") !== (role.employment ?? "Full-time")) last.employment = undefined;
    } else {
      groups.push({
        company: role.company,
        employment: role.employment ?? "Full-time",
        start: role.start,
        end: role.end,
        roles: [role],
      });
    }
  }
  return groups;
}
