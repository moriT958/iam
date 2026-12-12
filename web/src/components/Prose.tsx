import { useRef, type MouseEvent } from "react";

/** Renders build-time HTML. Copy buttons are wired by event delegation. */
export function Prose({ html }: { html: string }) {
  const timer = useRef<number>(0);

  const onClick = (e: MouseEvent<HTMLDivElement>) => {
    const btn = (e.target as HTMLElement).closest<HTMLButtonElement>(
      ".copy-btn",
    );
    const code = btn?.parentElement?.querySelector("pre")?.textContent;
    if (!btn || code == null) return;
    void navigator.clipboard.writeText(code).then(() => {
      btn.textContent = "Copied!";
      btn.style.color = "var(--primary)";
      btn.style.borderColor = "var(--primary)";
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => {
        btn.textContent = "Copy";
        btn.style.removeProperty("color");
        btn.style.removeProperty("border-color");
      }, 1500);
    });
  };

  return (
    <div
      className="article-body"
      onClick={onClick}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
