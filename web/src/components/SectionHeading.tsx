import type { ReactNode } from "react";

/** Section heading (h2) on the top page, with a `##` marker. */
export function SectionHeading({
  children,
  aside,
}: {
  children: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <div className="flex items-baseline gap-2.5">
      <h2 className="text-[20px] leading-[1.3] font-bold text-foreground">
        <span className="text-primary">## </span>
        {children}
      </h2>
      {aside && <span className="text-xs text-muted-foreground">{aside}</span>}
    </div>
  );
}
