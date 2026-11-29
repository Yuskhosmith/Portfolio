export type Theme = "light" | "dark";

export const EDITION_COLORS: Record<Theme, string> = { light: "#F3EEE3", dark: "#100F0D" };

export const themeInitScript = `document.documentElement.classList.add("js");try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

export const editionInitScript = `(function(){var d=document.documentElement,c=${JSON.stringify(EDITION_COLORS)};d.classList.add("js");try{var t=localStorage.getItem("theme");d.dataset.theme=t==="light"||t==="dark"?t:matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}catch(e){d.dataset.theme="light"}var m=document.createElement("meta");m.name="theme-color";m.content=c[d.dataset.theme];document.head.appendChild(m)})();`;

export const currentTheme = (fallback: Theme): Theme => {
  const t = document.documentElement.dataset.theme;
  return t === "light" || t === "dark" ? t : fallback;
};

export function applyTheme(next: Theme, { syncThemeColor = false } = {}) {
  document.documentElement.dataset.theme = next;
  try {
    localStorage.setItem("theme", next);
  } catch {}
  if (syncThemeColor) {
    document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((m) => {
      m.content = EDITION_COLORS[next];
    });
  }
}

export function switchTheme(apply: () => void, event: React.MouseEvent) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!document.startViewTransition || reduced) {
    apply();
    return;
  }
  const { clientX: x, clientY: y } = event;
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  document.startViewTransition(apply).ready.then(() => {
    document.documentElement.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
      { duration: 550, easing: "cubic-bezier(0.65, 0, 0.35, 1)", pseudoElement: "::view-transition-new(root)" },
    );
  });
}
