import type { ReactNode } from "react";

/** Standard page column: 820px wide with the site's padding. */
export function Content({
  children,
  top = 32,
}: {
  children: ReactNode;
  top?: 32 | 36;
}) {
  return (
    <div
      className={`mx-auto w-full max-w-205 px-9 pb-12 max-sm:px-4 max-sm:pb-10 ${top === 36 ? "pt-9 max-sm:pt-6" : "pt-8 max-sm:pt-5"}`}
    >
      {children}
    </div>
  );
}
