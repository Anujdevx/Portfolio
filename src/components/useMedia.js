import { useSyncExternalStore } from "react";

// Subscribes to a CSS media query. Renders `false` on the server and first paint.
export default function useMedia(query) {
  return useSyncExternalStore(
    (onChange) => {
      const m = window.matchMedia(query);
      m.addEventListener("change", onChange);
      return () => m.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => false
  );
}
