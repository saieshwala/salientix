"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const getYear = () => new Date().getFullYear();

/** Stays correct after New Year even if the site has not been rebuilt. */
export function CurrentYear({ builtIn }: { builtIn: number }) {
  return <>{useSyncExternalStore(subscribe, getYear, () => builtIn)}</>;
}
