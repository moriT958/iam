import all from "virtual:posts";
import type { PostData } from "../../plugins/posts.ts";

export type Post = Omit<PostData, "date"> & { date: Date };

/** Every post (external-link posts included), newest first. */
export const posts: Post[] = all
  .map((p) => ({ ...p, date: new Date(p.date) }))
  .sort((a, b) => b.date.getTime() - a.date.getTime());

/** Posts that have a page of their own, newest first. */
export const pagePosts = posts.filter((p) => !p.url);

export const postById = (id: string) => pagePosts.find((p) => p.id === id);

export const postHref = (p: Pick<Post, "id" | "url">) =>
  p.url ?? `/posts/${p.id}`;

export const isoDate = (d: Date) => d.toISOString().slice(0, 10);

/** Every tag in use, in order of first appearance. */
export const tags = [...new Set(posts.flatMap((p) => p.tags))];

export const tagHref = (tag: string) => `/tags/${encodeURIComponent(tag)}`;

export const postsByTag = (tag: string) =>
  posts.filter((p) => p.tags.includes(tag));
