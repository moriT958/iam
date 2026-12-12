import { Link } from "react-router";
import { cn } from "@/lib/utils";
import { postHref, type Post } from "@/lib/posts.ts";

function NavCard({
  post,
  label,
  end,
}: {
  post: Post;
  label: string;
  end?: boolean;
}) {
  return (
    <Link
      to={postHref(post)}
      className={cn(
        "rounded-lg border bg-card p-3.5 text-foreground hover:border-border-strong",
        end && "text-right",
      )}
    >
      <div className="text-[11px] text-muted-foreground">{label}</div>
      <div className="mt-0.75 text-[13px] wrap-anywhere">{post.title}</div>
    </Link>
  );
}

export function PostNav({
  prev,
  next,
}: {
  prev: Post | null;
  next: Post | null;
}) {
  return (
    <div className="mt-9 grid grid-cols-2 gap-3 border-t pt-4.5 max-sm:grid-cols-1">
      {prev ? <NavCard post={prev} label="← 前の記事" /> : <div />}
      {next ? <NavCard post={next} label="次の記事 →" end /> : <div />}
    </div>
  );
}
