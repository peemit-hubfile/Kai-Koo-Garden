"use client";
import { useCallback, useSyncExternalStore } from "react";

/** Tiny localStorage-backed list store (favorites, recently viewed, search history). */
const listeners = new Set<() => void>();
const cache = new Map<string, string[]>();

function read(key: string): string[] {
  if (!cache.has(key)) {
    try {
      cache.set(key, JSON.parse(localStorage.getItem(key) || "[]"));
    } catch {
      cache.set(key, []);
    }
  }
  return cache.get(key)!;
}
function write(key: string, v: string[]) {
  cache.set(key, v);
  try {
    localStorage.setItem(key, JSON.stringify(v));
  } catch {}
  listeners.forEach((l) => l());
}
const subscribe = (cb: () => void) => {
  listeners.add(cb);
  return () => listeners.delete(cb);
};
const EMPTY: string[] = [];

export function useList(key: string) {
  const list = useSyncExternalStore(subscribe, () => read(key), () => EMPTY);
  const toggle = useCallback(
    (id: string) => {
      const cur = read(key);
      write(key, cur.includes(id) ? cur.filter((x) => x !== id) : [id, ...cur]);
    },
    [key],
  );
  const push = useCallback(
    (id: string, max = 12) => {
      const cur = read(key).filter((x) => x !== id);
      write(key, [id, ...cur].slice(0, max));
    },
    [key],
  );
  const clear = useCallback(() => write(key, []), [key]);
  return { list, toggle, push, clear };
}

export const KEYS = { fav: "kk:fav", recent: "kk:recent", searches: "kk:searches" };
