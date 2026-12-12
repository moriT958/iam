import type { ReactNode } from "react";

/** Page title (h1) with a `#` marker and an optional subtitle. */
export function PageHeading({
  title,
  children,
}: {
  title: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className={children ? "mb-1 pb-3.5" : ""}>
      <h1 className="text-[28px] leading-[1.35] font-bold tracking-[-0.4px] text-foreground max-sm:text-[24px]">
        <span className="text-primary"># </span>
        {title}
      </h1>
      {children && (
        <div className="mt-1 flex items-center gap-2.5 text-xs text-muted-foreground">
          {children}
        </div>
      )}
    </div>
  );
}
