import { Link } from "react-router";
import { Content } from "@/components/Content";
import { PageHeading } from "@/components/PageHeading";
import { PostList } from "@/components/PostList";
import { postsByTag } from "@/lib/posts.ts";

export function TagPage({ tag }: { tag: string }) {
  const list = postsByTag(tag);
  return (
    <Content>
      <PageHeading title={tag}>
        <span>
          {list.length} posts tagged <span className="text-teal">#{tag}</span>
        </span>
        <span>·</span>
        <Link to="/" className="hover:text-foreground">
          ← top
        </Link>
      </PageHeading>
      <PostList posts={list} />
    </Content>
  );
}
