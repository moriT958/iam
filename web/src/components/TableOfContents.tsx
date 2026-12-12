import { useEffect, useState } from "react";
import type { Heading } from "../../plugins/posts.ts";
import { cn } from "@/lib/utils";

const OFFSET = 88;

/**
 * Fixed to the right of the text column (which is centred, 748px of text), so
 * it never moves while the page scrolls: 40px past the text's right edge.
 * Below 1280px it sits at the right edge instead and the column moves left
 * (PostPage.tsx). Hidden below lg.
 */
export function TableOfContents({ items }: { items: Heading[] }) {
  const [current, setCurrent] = useState(items[0]?.id ?? "");
  useEffect(() => {
    let raf = 0;
    const update = () => {
      let best = items[0]?.id ?? "";
      for (const { id } of items) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < OFFSET) best = id;
      }
      setCurrent(best);
    };
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        update();
        raf = 0;
      });
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [items]);

  return (
    <nav
      aria-label="目次"
      className="fixed top-25 left-[calc(50%+414px)] hidden lg:max-xl:right-4 lg:max-xl:left-auto max-h-[calc(100vh-180px)] w-50 overflow-y-auto pr-1 lg:block"
    >
      <p className="mb-2.5 text-[11px] font-semibold tracking-[0.08em] text-muted-foreground uppercase">
        On this page
      </p>
      <ul className="m-0 list-none border-l pl-3">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className={cn(
                "block py-1 text-xs leading-[1.45] text-muted-foreground hover:text-foreground",
                item.depth === 3 && "py-0.75 pl-3 text-dim",
                current === item.id && "text-teal hover:text-teal",
              )}
            >
              {item.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
