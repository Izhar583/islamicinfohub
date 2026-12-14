"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";

const LOCAL_EVENT = "islaminfohub-storage-change";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(LOCAL_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(LOCAL_EVENT, callback);
  };
}

export function useLocalStorageState<T>(
  key: string,
  fallback: T
): [T, (next: T | ((prev: T) => T)) => void] {
  const raw = useSyncExternalStore(
    subscribe,
    () => {
      try {
        return window.localStorage.getItem(key);
      } catch {
        return null;
      }
    },
    () => null
  );

  const value = useMemo(() => {
    if (raw === null) return fallback;
    try {
      return JSON.parse(raw) as T;
    } catch {
      return fallback;
    }
  }, [raw, fallback]);

  const setValue = useCallback(
    (next: T | ((prev: T) => T)) => {
      const current = (() => {
        try {
          const item = window.localStorage.getItem(key);
          return item === null ? fallback : (JSON.parse(item) as T);
        } catch {
          return fallback;
        }
      })();
      const resolved =
        typeof next === "function"
          ? (next as (prev: T) => T)(current)
          : next;
      try {
        window.localStorage.setItem(key, JSON.stringify(resolved));
        window.dispatchEvent(new Event(LOCAL_EVENT));
      } catch {
        // Ignore storage write errors
      }
    },
    [key, fallback]
  );

  return [value, setValue];
}
