import { useState } from "react";
import { PostList } from "@/components/PostList";
import { SectionHeading } from "@/components/SectionHeading";
import type { Post } from "@/lib/posts.ts";
import { cn } from "@/lib/utils";

const FILTERS = [
  { value: "all", label: "All" },
  { value: "post", label: "post" },
  { value: "talk", label: "talk" },
  { value: "work", label: "work" },
] as const;

type Filter = (typeof FILTERS)[number]["value"];

/**
 * Everything on the site, newest first, filterable by kind. Only posts exist
 * so far; talks and works join the list once there are any.
 */
export function Activities({ posts }: { posts: Post[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const list = filter === "all" || filter === "post" ? posts : [];

  return (
    <section className="mt-9">
      <SectionHeading>activities</SectionHeading>
      <div
        role="group"
        aria-label="Filter"
        className="mt-3 mb-2 flex flex-wrap gap-2"
      >
        {FILTERS.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            onClick={() => setFilter(value)}
            aria-pressed={filter === value}
            className={cn(
              "cursor-pointer rounded-full px-3.5 py-1 text-[13px] leading-[1.6]",
              filter === value
                ? "bg-foreground text-background"
                : "bg-foreground/5 text-muted-foreground hover:bg-foreground/10 hover:text-foreground",
            )}
          >
            {label}
          </button>
        ))}
      </div>
      {list.length === 0 ? (
        <p className="px-1 py-3 text-[13px] text-muted-foreground">
          まだありません。
        </p>
      ) : (
        <PostList posts={list} />
      )}
    </section>
  );
}
