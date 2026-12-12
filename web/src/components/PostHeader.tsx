import { Link } from "react-router";
import { TagLink } from "@/components/TagLink";
import { isoDate, type Post } from "@/lib/posts.ts";

export function PostHeader({ post }: { post: Post }) {
  return (
    <header>
      <Link
        to="/"
        aria-label="Back to top"
        className="inline-flex items-center text-xs text-muted-foreground hover:text-foreground"
      >
        ←
      </Link>
      <div className="mt-6 text-xs text-muted-foreground">
        {isoDate(post.date)}
      </div>
      <h1 className="mt-1.5 mb-2.5 text-[28px] leading-[1.35] font-bold tracking-[-0.4px] wrap-anywhere text-foreground max-sm:text-[22px]">
        <span className="text-primary"># </span>
        {post.title}
      </h1>
      <div className="flex flex-wrap gap-2.5">
        {post.tags.map((tag) => (
          <TagLink key={tag} tag={tag} />
        ))}
      </div>
    </header>
  );
}
