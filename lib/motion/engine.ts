import { gsap } from "gsap";
import { Flip } from "gsap/Flip";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, Flip);

export { gsap, Flip, ScrollTrigger };

const REDUCE = "(prefers-reduced-motion: reduce)";
const MOTION = "(prefers-reduced-motion: no-preference)";

export const prefersReducedMotion = () => window.matchMedia(REDUCE).matches;

type Select = (selector: string) => HTMLElement[];

const offscreen = (el: Element) => el.getBoundingClientRect().top > window.innerHeight;

function reveals(q: Select) {
  const items = q('[data-anim="reveal"]').filter(offscreen);
  if (!items.length) return;

  gsap.set(items, { autoAlpha: 0, y: 16 });
  ScrollTrigger.batch(items, {
    start: "top 88%",
    once: true,
    onEnter: (batch) =>
      gsap.to(batch, { autoAlpha: 1, y: 0, duration: 0.6, ease: "power2.out", stagger: 0.08, overwrite: true }),
  });
}

function chains(q: Select) {
  q("[data-chain]").forEach((chain) => {
    gsap.from(chain.querySelectorAll("[data-chain-line]"), {
      scaleY: 0,
      transformOrigin: "top center",
      ease: "none",
      scrollTrigger: { trigger: chain, start: "top 85%", end: "bottom 65%", scrub: 0.6 },
    });
    gsap.from(chain.querySelectorAll("[data-chain-dot]"), {
      scale: 0,
      duration: 0.4,
      ease: "back.out(2)",
      stagger: 0.15,
      scrollTrigger: { trigger: chain, start: "top 85%", once: true },
    });
  });
}

function projects(q: Select) {
  q("[data-project]").forEach((section, i) => {
    const text = section.querySelector<HTMLElement>("[data-project-text]");
    const media = section.querySelector<HTMLElement>("[data-project-media]");
    const img = media?.querySelector("img");
    const fromSide = i % 2 === 0 ? "inset(0% 100% 0% 0%)" : "inset(0% 0% 0% 100%)";

    if (img) {
      gsap.fromTo(
        img,
        { yPercent: -4 },
        { yPercent: 4, ease: "none", scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: true } },
      );
    }
    if (!offscreen(section)) return;

    const tl = gsap.timeline({ scrollTrigger: { trigger: section, start: "top 78%", once: true } });
    if (text) tl.from(text.children, { y: 16, autoAlpha: 0, duration: 0.55, ease: "power2.out", stagger: 0.08 }, 0);
    if (media) {
      tl.fromTo(
        media,
        { clipPath: fromSide },
        { clipPath: "inset(0% 0% 0% 0%)", duration: 0.8, ease: "power3.inOut" },
        0.05,
      );
    }
  });
}

function magnetic(q: Select) {
  if (!window.matchMedia("(pointer: fine)").matches) return;

  const cleanups = q("[data-magnetic]").map((el) => {
    const xTo = gsap.quickTo(el, "x", { duration: 0.4, ease: "power3" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.4, ease: "power3" });
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - (r.left + r.width / 2)) * 0.25);
      yTo((e.clientY - (r.top + r.height / 2)) * 0.35);
    };
    const leave = () => {
      xTo(0);
      yTo(0);
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  });

  return () => cleanups.forEach((fn) => fn());
}

function route(q: Select) {
  q("[data-route]").forEach((map) => {
    if (!offscreen(map)) return;
    const lines = map.querySelectorAll("[data-route-line]");
    const stops = map.querySelectorAll("[data-route-stop]");
    const labels = map.querySelectorAll("[data-route-label]");
    gsap.set(lines, { scaleX: 0, transformOrigin: "left center" });
    gsap.set(stops, { scale: 0, transformOrigin: "center", transformBox: "fill-box" });
    gsap.set(labels, { autoAlpha: 0 });

    const tl = gsap.timeline({ scrollTrigger: { trigger: map, start: "top 75%", once: true } });
    tl.to(lines, { scaleX: 1, duration: 0.7, ease: "power2.inOut", stagger: 0.14 }, 0)
      .to(stops, { scale: 1, duration: 0.35, ease: "back.out(2.5)", stagger: 0.05 }, 0.25)
      .to(labels, { autoAlpha: 1, duration: 0.4, stagger: 0.06 }, 0.2);
  });
}

function index(q: Select) {
  q("[data-index]").forEach((el) => {
    if (!offscreen(el)) return;
    const leaders = el.querySelectorAll("[data-leader]");
    const markers = el.querySelectorAll("[data-marker]");
    gsap.set(leaders, { scaleX: 0 });
    gsap.set(markers, { backgroundSize: "0% 100%" });
    const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 80%", once: true } });
    tl.to(leaders, { scaleX: 1, duration: 0.5, ease: "power2.out", stagger: 0.025 }, 0).to(
      markers,
      { backgroundSize: "100% 100%", duration: 0.45, ease: "power2.inOut", stagger: 0.12 },
      0.3,
    );
  });
}

function stamps(q: Select) {
  q("[data-stamp]")
    .filter(offscreen)
    .forEach((el) => {
      gsap.from(el, {
        scale: 1.8,
        rotation: -25,
        autoAlpha: 0,
        duration: 0.5,
        ease: "back.out(1.6)",
        scrollTrigger: { trigger: el, start: "top 85%", once: true },
      });
    });
}

function develop(q: Select) {
  q("[data-develop]")
    .filter(offscreen)
    .forEach((el) => {
      gsap.from(el, {
        filter: "brightness(1.9) contrast(0.55) saturate(0)",
        duration: 1.6,
        ease: "power2.out",
        clearProps: "filter",
        scrollTrigger: { trigger: el, start: "top 80%", once: true },
      });
    });
}

const FLAP_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

function flaps(q: Select) {
  q("[data-flap]")
    .filter(offscreen)
    .forEach((el) => {
      const target = el.dataset.flap ?? el.textContent ?? "";
      const state = { p: 0 };
      gsap.to(state, {
        p: 1,
        duration: 1.1,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top 85%", once: true },
        onUpdate: () => {
          if (state.p === 0) {
            el.textContent = target;
            return;
          }
          const settled = Math.floor(state.p * target.length);
          el.textContent = [...target]
            .map((ch, i) => (i < settled || ch === " " ? ch : FLAP_CHARS[(Math.random() * FLAP_CHARS.length) | 0]))
            .join("");
        },
        onComplete: () => {
          el.textContent = target;
        },
      });
    });
}

export function animatePage(root: HTMLElement) {
  const q = gsap.utils.selector(root) as Select;
  const mm = gsap.matchMedia();

  mm.add({ motion: MOTION, reduce: REDUCE }, (context) => {
    if (!context.conditions?.motion) return;
    reveals(q);
    chains(q);
    projects(q);
    route(q);
    index(q);
    stamps(q);
    develop(q);
    flaps(q);
    return magnetic(q);
  });

  return () => mm.revert();
}
