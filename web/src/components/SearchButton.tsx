import { SearchIcon } from "lucide-react";
import { SearchDialog } from "@/components/SearchDialog";

/** Round search button in the bottom-right corner (also ⌘K / Ctrl+K). */
export function SearchButton() {
  return (
    <SearchDialog
      trigger={(open) => (
        <button
          type="button"
          onClick={open}
          aria-label="Search (⌘K)"
          title="Search (⌘K)"
          className="fixed right-6 bottom-[calc(1.5rem+env(safe-area-inset-bottom))] z-100 flex size-10 cursor-pointer items-center justify-center rounded-full border bg-background text-muted-foreground shadow-xs hover:bg-[linear-gradient(var(--accent),var(--accent))] hover:text-foreground max-sm:right-4 max-sm:bottom-[calc(1rem+env(safe-area-inset-bottom))]"
        >
          <SearchIcon className="size-4.5" />
        </button>
      )}
    />
  );
}
