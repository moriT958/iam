import { useEffect, type ReactNode } from "react";
import { useLocation, useNavigationType } from "react-router";
import { Footer } from "@/components/Footer";
import { SearchButton } from "@/components/SearchButton";
import { useHead } from "@/hooks/use-head.ts";

/**
 * Client-side navigation does not move the scroll position by itself: go to
 * the `#hash` target if there is one, otherwise to the top. Back/forward
 * (POP) is left to the browser's own scroll restoration.
 */
function useScrollOnNavigate() {
  const { pathname, hash } = useLocation();
  const type = useNavigationType();
  useEffect(() => {
    if (type === "POP") return;
    if (hash) {
      document
        .getElementById(decodeURIComponent(hash.slice(1)))
        ?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash, type]);
}

export function Layout({ children }: { children: ReactNode }) {
  useHead(useLocation().pathname);
  useScrollOnNavigate();

  return (
    <div className="grid min-h-screen grid-rows-[1fr_auto] bg-background text-foreground">
      <SearchButton />
      <main className="min-w-0">{children}</main>
      <Footer />
    </div>
  );
}
