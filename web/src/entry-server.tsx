import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router";
import { App } from "./App.tsx";

export { allPaths, headOf } from "@/lib/meta.ts";
export { pagePosts, postHref, posts } from "@/lib/posts.ts";

export function render(url: string): string {
  return renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>,
  );
}
