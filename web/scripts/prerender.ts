// Runs after `vite build` (client -> dist/) and `vite build --ssr` (-> dist-ssr/).
// Renders every route to dist/<path>/index.html and writes the non-HTML files
// the site serves: rss.xml, posts.json (read by the Go server) and 404.html.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import type { Head } from "../src/lib/meta.ts";
import { SITE, SITE_NAME } from "../src/lib/site.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const ssrDir = join(root, "dist-ssr");

type Entry = {
  render(url: string): string;
  allPaths(): string[];
  headOf(pathname: string): Head;
  postHref(p: { id: string; url?: string }): string;
  pagePosts: { id: string }[];
  posts: {
    id: string;
    title: string;
    description?: string;
    date: Date;
    url?: string;
  }[];
};

const entry = (await import(
  pathToFileURL(join(ssrDir, "entry-server.js")).href
)) as Entry;

const esc = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

function headFor(pathname: string): string {
  const head = entry.headOf(pathname);
  return [
    ...head.meta.map(
      ([attr, key, value]) =>
        `<meta ${attr}="${key}" content="${esc(value)}" />`,
    ),
    `<link rel="canonical" href="${esc(head.canonical)}" />`,
    `<title>${esc(head.title)}</title>`,
  ].join("\n    ");
}

const template = readFileSync(join(dist, "index.html"), "utf-8");
if (!template.includes("<!--head-->") || !template.includes("<!--app-->")) {
  throw new Error("dist/index.html lost its <!--head--> / <!--app--> markers");
}

function page(pathname: string): string {
  return template
    .replace("<!--head-->", () => headFor(pathname))
    .replace("<!--app-->", () => entry.render(pathname));
}

// Static handler serves `<dir>/index.html`, so `/posts/x` -> posts/x/index.html.
const paths = entry.allPaths();
for (const path of paths) {
  const dir = join(dist, ...path.split("/").map(decodeURIComponent));
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "index.html"), page(path));
}
writeFileSync(join(dist, "404.html"), page("/404"));

// Go server: likes are accepted only for posts that have a page.
writeFileSync(
  join(dist, "posts.json"),
  JSON.stringify({ slugs: entry.pagePosts.map((p) => p.id).sort() }),
);

// Trailing slash: the canonical form the static handler serves.
const link = (p: { id: string; url?: string }) =>
  p.url ?? `${new URL(entry.postHref(p), SITE).href}/`;

const items = entry.posts
  .map(
    (p) => `<item>
<title>${esc(p.title)}</title>
<link>${esc(link(p))}</link>
<guid isPermaLink="true">${esc(link(p))}</guid>
${p.description ? `<description>${esc(p.description)}</description>\n` : ""}<pubDate>${p.date.toUTCString()}</pubDate>
</item>`,
  )
  .join("\n");
writeFileSync(
  join(dist, "rss.xml"),
  `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${SITE_NAME}</title><description>moriT958 の技術ブログ</description><link>${SITE}/</link>
${items}
</channel></rss>`,
);

rmSync(ssrDir, { recursive: true, force: true });
console.log(`prerender: ${paths.length} pages + 404.html, posts.json, rss.xml`);
