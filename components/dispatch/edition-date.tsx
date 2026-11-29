"use client";

import { useSyncExternalStore } from "react";

const format = () =>
  new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Lagos",
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date());

const subscribe = () => () => {};

const EditionDate = ({ initial }: { initial: string }) => {
  const date = useSyncExternalStore(subscribe, format, () => initial);
  return <time>{date}</time>;
};

export default EditionDate;
