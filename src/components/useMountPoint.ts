import { useEffect, useState } from "react";

type Target = { parent: Element; before: Element | null } | null;

/** Creates a div and keeps it placed where find() says, even when React re-renders the page. */
export function useMountPoint(find: () => Target, className = ""): HTMLElement | null {
  const [host, setHost] = useState<HTMLElement | null>(null);

  useEffect(() => {
    const el = document.createElement("div");
    el.className = className;
    const place = () => {
      const t = find();
      if (t) {
        const wrongPlace =
          el.parentElement !== t.parent ||
          (t.before ? el.nextSibling !== t.before : el.nextSibling !== null);
        if (wrongPlace) t.parent.insertBefore(el, t.before);
        setHost(el);
      } else {
        if (el.parentElement) el.remove();
        setHost(null);
      }
    };
    place();
    const observer = new MutationObserver(place);
    observer.observe(document.body, { childList: true, subtree: true });
    return () => {
      observer.disconnect();
      el.remove();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return host;
}