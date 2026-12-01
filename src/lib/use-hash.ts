import { useSyncExternalStore } from "react";

function subscribe(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}

/** The URL hash, empty on the server. It selects which cards the page shows. */
export function useHash() {
  return useSyncExternalStore(subscribe, () => window.location.hash, () => "");
}
