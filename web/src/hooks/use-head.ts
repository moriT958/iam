import { useEffect } from "react";
import { headOf } from "@/lib/meta.ts";

/**
 * Keeps <head> in sync on client-side navigation. The first render's head is
 * written into the HTML by the prerender script (see scripts/prerender.ts).
 */
export function useHead(pathname: string) {
  useEffect(() => {
    const head = headOf(pathname);
    document.title = head.title;
    for (const [attr, key, value] of head.meta) {
      let el = document.head.querySelector<HTMLMetaElement>(
        `meta[${attr}="${key}"]`,
      );
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.content = value;
    }
    let link = document.head.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]',
    );
    if (!link) {
      link = document.createElement("link");
      link.rel = "canonical";
      document.head.appendChild(link);
    }
    link.href = head.canonical;
  }, [pathname]);
}
