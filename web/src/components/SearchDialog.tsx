import { useEffect, useMemo, useState, type ReactNode } from "react";
import { useNavigate } from "react-router";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { isoDate, postHref, posts } from "@/lib/posts.ts";

function highlight(text: string, query: string): ReactNode {
  const q = query.trim();
  if (!q) return text;
  const parts = text.split(
    new RegExp(`(${q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi"),
  );
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <mark key={i} className="rounded-xs bg-primary-soft text-primary">
        {part}
      </mark>
    ) : (
      part
    ),
  );
}

/** `trigger` renders the button that opens the dialog (styled by the caller). */
export function SearchDialog({
  trigger,
}: {
  trigger: (open: () => void) => ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return posts.slice(0, 6);
    return posts.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        (p.description ?? "").toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q)),
    );
  }, [query]);

  const go = (href: string) => {
    setOpen(false);
    if (/^https?:/.test(href)) window.open(href, "_blank", "noopener");
    else void navigate(href);
  };

  return (
    <>
      {trigger(() => setOpen(true))}
      <CommandDialog
        open={open}
        onOpenChange={(o) => {
          setOpen(o);
          if (!o) setQuery("");
        }}
        title="Search"
        description="Search posts"
      >
        <Command shouldFilter={false}>
          <CommandInput
            placeholder="Search posts..."
            value={query}
            onValueChange={setQuery}
          />
          <CommandList>
            <CommandEmpty>
              No results for "<span className="text-foreground">{query}</span>"
            </CommandEmpty>
            <CommandGroup>
              {results.map((p) => (
                <CommandItem
                  key={p.id}
                  value={p.id}
                  onSelect={() => go(postHref(p))}
                >
                  <div className="text-sm font-medium text-foreground">
                    {highlight(p.title, query)}
                  </div>
                  <div className="mt-0.75 flex gap-2.5 text-xs text-muted-foreground">
                    <span>{isoDate(p.date)}</span>
                    {p.tags.map((t) => (
                      <span key={t} className="text-teal">
                        #{t}
                      </span>
                    ))}
                  </div>
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
          <div className="flex gap-3.5 px-4.5 py-2 text-[11px] text-dim">
            <span>↑↓ navigate</span>
            <span>↵ open</span>
            <span>esc close</span>
          </div>
        </Command>
      </CommandDialog>
    </>
  );
}
