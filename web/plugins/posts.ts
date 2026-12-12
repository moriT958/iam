// Vite plugin: turns src/content/posts/*.md into the `virtual:posts` module.
//
// Markdown is converted here, at build time, by a unified pipeline
// (remark -> rehype). The browser never parses Markdown.
import { readdirSync, readFileSync } from "node:fs";
import { join, basename } from "node:path";
import matter from "gray-matter";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeRaw from "rehype-raw";
import rehypeSlug from "rehype-slug";
import rehypeHighlight from "rehype-highlight";
import rehypeStringify from "rehype-stringify";
import { visit } from "unist-util-visit";
import type { Element, Root } from "hast";
import type { Plugin } from "vite";

export type Heading = { id: string; text: string; depth: number };

export type PostData = {
  id: string;
  title: string;
  /** ISO 8601 (YYYY-MM-DD) */
  date: string;
  description?: string;
  tags: string[];
  draft: boolean;
  /** External link: the post has no page of its own. */
  url?: string;
  html: string;
  headings: Heading[];
};

const VIRTUAL_ID = "virtual:posts";
const RESOLVED_ID = "\0" + VIRTUAL_ID;

function textOf(node: Element): string {
  let out = "";
  visit(node, "text", (t) => {
    out += t.value;
  });
  return out;
}

function rehypeLazyImages() {
  return (tree: Root) => {
    visit(tree, "element", (node) => {
      if (node.tagName === "img") {
        node.properties.loading ??= "lazy";
        node.properties.decoding ??= "async";
      }
    });
  };
}

/** Wrap every <pre> in `.code-wrapper` and add a copy button (see Prose.tsx). */
function rehypeCodeWrapper() {
  return (tree: Root) => {
    visit(tree, "element", (node, index, parent) => {
      if (node.tagName !== "pre" || !parent || index === undefined) return;
      if (parent.type === "element" && parent.properties.className) return;
      const button: Element = {
        type: "element",
        tagName: "button",
        properties: {
          type: "button",
          className: ["copy-btn"],
          ariaLabel: "Copy code",
        },
        children: [{ type: "text", value: "Copy" }],
      };
      const wrapper: Element = {
        type: "element",
        tagName: "div",
        properties: { className: ["code-wrapper"] },
        children: [node, button],
      };
      parent.children[index] = wrapper;
      return "skip";
    });
  };
}

function rehypeCollectHeadings(sink: Heading[]) {
  return (tree: Root) => {
    visit(tree, "element", (node) => {
      const m = /^h([1-6])$/.exec(node.tagName);
      if (!m || typeof node.properties.id !== "string") return;
      sink.push({
        id: node.properties.id,
        text: textOf(node),
        depth: Number(m[1]),
      });
    });
  };
}

async function render(markdown: string) {
  const headings: Heading[] = [];
  const file = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    // Posts may embed raw HTML (e.g. <figure>); keep it, as Astro did, and
    // parse it so the rehype plugins below see those elements too.
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypeRaw)
    .use(rehypeSlug)
    .use(rehypeHighlight)
    .use(rehypeLazyImages)
    .use(rehypeCodeWrapper)
    .use(rehypeCollectHeadings, headings)
    .use(rehypeStringify)
    .process(markdown);
  return { html: String(file), headings };
}

function toISODate(v: unknown): string {
  const d = v instanceof Date ? v : new Date(String(v));
  if (Number.isNaN(d.getTime())) throw new Error(`invalid date: ${String(v)}`);
  return d.toISOString().slice(0, 10);
}

export async function loadPosts(dir: string): Promise<PostData[]> {
  const files = readdirSync(dir).filter((f) => f.endsWith(".md"));
  return Promise.all(
    files.map(async (f) => {
      const path = join(dir, f);
      const { data, content } = matter(readFileSync(path, "utf-8"));
      if (typeof data.title !== "string") {
        throw new Error(`${path}: frontmatter "title" is required`);
      }
      const { html, headings } = await render(content);
      return {
        id: basename(f, ".md"),
        title: data.title,
        date: toISODate(data.date),
        description: data.description,
        tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
        draft: data.draft === true,
        url: data.url,
        html,
        headings,
      } satisfies PostData;
    }),
  );
}

export function posts(opts: { dir: string }): Plugin {
  let includeDrafts = false;
  return {
    name: "iam:posts",
    configResolved(config) {
      includeDrafts = config.command === "serve";
    },
    resolveId(id) {
      return id === VIRTUAL_ID ? RESOLVED_ID : null;
    },
    async load(id) {
      if (id !== RESOLVED_ID) return null;
      // Drafts are dropped here so that they never reach the production bundle.
      const all = (await loadPosts(opts.dir)).filter(
        (p) => includeDrafts || !p.draft,
      );
      return `export default ${JSON.stringify(all)};`;
    },
    handleHotUpdate({ file, server }) {
      if (!file.startsWith(opts.dir)) return;
      const mod = server.moduleGraph.getModuleById(RESOLVED_ID);
      if (mod) server.moduleGraph.invalidateModule(mod);
      server.ws.send({ type: "full-reload" });
    },
  };
}
