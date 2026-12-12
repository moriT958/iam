import { PostActions } from "@/components/PostActions";
import { PostHeader } from "@/components/PostHeader";
import { PostNav } from "@/components/PostNav";
import { Prose } from "@/components/Prose";
import { TableOfContents } from "@/components/TableOfContents";
import { pagePosts, type Post } from "@/lib/posts.ts";

export function PostPage({ post }: { post: Post }) {
  const i = pagePosts.findIndex((p) => p.id === post.id);
  const prev = pagePosts[i + 1] ?? null;
  const next = pagePosts[i - 1] ?? null;
  const toc = post.headings.filter((h) => h.depth === 2 || h.depth === 3);

  // Same column as the other pages (Content.tsx). Between lg and 1280px the
  // centred column leaves no room for the table of contents, so the column
  // moves left of it, keeping room on its left for the like/share buttons.
  return (
    <>
      <article className="mx-auto w-full lg:max-xl:mr-58 lg:max-xl:w-auto lg:max-xl:ml-[max(112px,calc(100%-1052px))] max-w-205 min-w-0 px-9 pt-7 pb-15 max-sm:px-4 max-sm:pt-5 max-sm:pb-12">
        <PostHeader post={post} />
        <Prose html={post.html} />
        <PostNav prev={prev} next={next} />
      </article>
      {toc.length > 0 && <TableOfContents items={toc} />}
      <PostActions slug={post.id} title={post.title} />
    </>
  );
}
