import { Link } from "react-router";
import { TagLink } from "@/components/TagLink";
import { isoDate, postHref, type Post } from "@/lib/posts.ts";

/**
 * One row per post: date, title, then its tags on the right (below the title
 * on narrow screens). The whole row is clickable through an overlay link;
 * the tag links sit above it, since links cannot be nested.
 */
function PostRow({ post }: { post: Post }) {
  const overlay = "absolute inset-0 rounded-sm";
  return (
    <div className="relative grid grid-cols-[94px_1fr_auto] items-baseline gap-x-3.5 gap-y-1 rounded-sm px-1.5 py-2 text-foreground hover:bg-accent max-sm:grid-cols-[94px_1fr]">
      {post.url ? (
        <a
          href={post.url}
          target="_blank"
          rel="noopener noreferrer"
          className={overlay}
          aria-label={post.title}
        />
      ) : (
        <Link to={postHref(post)} className={overlay} aria-label={post.title} />
      )}
      <span className="text-xs text-muted-foreground">
        {isoDate(post.date)}
      </span>
      <span className="text-sm">
        {post.title}
        {post.url && (
          <span className="ml-1.25 text-xs text-muted-foreground">↗</span>
        )}
      </span>
      {post.tags.length > 0 && (
        <span className="relative z-10 flex flex-wrap justify-end gap-2.5 max-sm:col-start-2 max-sm:justify-start">
          {post.tags.map((tag) => (
            <TagLink key={tag} tag={tag} />
          ))}
        </span>
      )}
    </div>
  );
}

export function PostList({ posts }: { posts: Post[] }) {
  return (
    <div className="mt-3 flex flex-col">
      {posts.map((p) => (
        <PostRow key={p.id} post={p} />
      ))}
    </div>
  );
}
