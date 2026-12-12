declare module "virtual:posts" {
  import type { PostData } from "../plugins/posts.ts";
  const posts: PostData[];
  export default posts;
}
