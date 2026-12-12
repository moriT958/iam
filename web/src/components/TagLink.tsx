import { Link } from "react-router";
import { tagHref } from "@/lib/posts.ts";

export function TagLink({ tag }: { tag: string }) {
  return (
    <Link
      to={tagHref(tag)}
      className="relative rounded-xs border-b border-dashed border-teal pb-px text-xs text-teal hover:border-solid hover:bg-teal/15"
    >
      <span className="opacity-70">#</span>
      {tag}
    </Link>
  );
}
