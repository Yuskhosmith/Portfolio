type Motion = typeof import("./engine");

let cached: Motion | null = null;
let pending: Promise<Motion> | null = null;

export const loadMotion = () => (pending ??= import("./engine").then((m) => (cached = m)));

export const getMotion = () => cached;
