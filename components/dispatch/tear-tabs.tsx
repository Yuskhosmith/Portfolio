"use client";

import { useRef, useState } from "react";

export type Tab = { label: string; detail: string; href?: string; copy?: string };

const TearTabs = ({ tabs }: { tabs: Tab[] }) => {
  const [torn, setTorn] = useState<Record<string, "torn" | "regrow">>({});
  const [note, setNote] = useState("");
  const timers = useRef<Record<string, ReturnType<typeof setTimeout>>>({});

  const tear = (key: string) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    clearTimeout(timers.current[key]);
    setTorn((t) => ({ ...t, [key]: "torn" }));
    timers.current[key] = setTimeout(() => {
      setTorn((t) => ({ ...t, [key]: "regrow" }));
      timers.current[key] = setTimeout(
        () =>
          setTorn((t) => {
            const next = { ...t };
            delete next[key];
            return next;
          }),
        600,
      );
    }, 2600);
  };

  const flash = (text: string) => {
    setNote(text);
    clearTimeout(timers.current.note);
    timers.current.note = setTimeout(() => setNote(""), 1800);
  };

  const copy = async (tab: Tab) => {
    try {
      await navigator.clipboard.writeText(tab.copy!);
      tear(tab.label);
      flash("Copied!");
    } catch {
      window.location.assign(`mailto:${tab.copy}`);
    }
  };

  const state = (key: string) => ({
    "data-torn": torn[key] === "torn" || undefined,
    "data-regrow": torn[key] === "regrow" || undefined,
  });

  return (
    <>
      <ul className="d-tabs" aria-label="Contact tabs">
        {tabs.map((tab) => (
          <li key={tab.label}>
            {tab.copy ? (
              <button type="button" className="d-tab" onClick={() => copy(tab)} {...state(tab.label)}>
                <b>{tab.label}</b>
                {tab.detail}
              </button>
            ) : (
              <a
                href={tab.href}
                target="_blank"
                rel="noreferrer noopener"
                className="d-tab"
                onClick={() => tear(tab.label)}
                {...state(tab.label)}
              >
                <b>{tab.label}</b>
                {tab.detail}
              </a>
            )}
          </li>
        ))}
      </ul>
      <span className="d-note" data-show={note !== ""} aria-live="polite">
        {note}
      </span>
    </>
  );
};

export default TearTabs;
