import { useEffect } from "react";

const HREF = "https://fonts.googleapis.com/css2?family=Patrick+Hand&display=swap";

/** Lazily loads Patrick Hand (handwriting font); idempotent, one link tag ever. */
export function useHandwritingFont() {
  useEffect(() => {
    if (document.querySelector('link[data-bm-font="patrick-hand"]')) return;
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.dataset.bmFont = "patrick-hand";
    link.href = HREF;
    document.head.appendChild(link);
  }, []);
}
