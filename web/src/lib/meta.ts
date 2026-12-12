import {
  pagePosts,
  postById,
  postHref,
  tagHref,
  tags,
  type Post,
} from "./posts.ts";
import { OG_IMAGE, SITE, SITE_NAME } from "./site.ts";

type Meta = {
  title: string;
  description: string;
  ogType: "website" | "article";
};

export type Route =
  | { kind: "home" }
  | { kind: "post"; post: Post }
  | { kind: "tag"; tag: string }
  | { kind: "notFound" };

const normalize = (pathname: string) =>
  pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;

/** The single place that maps a URL path to what it shows. */
export function resolveRoute(pathname: string): Route {
  const path = normalize(pathname);
  if (path === "/") return { kind: "home" };

  const seg = path.split("/");
  if (seg.length === 3 && seg[1] === "posts" && seg[2]) {
    const post = postById(decodeURIComponent(seg[2]));
    return post ? { kind: "post", post } : { kind: "notFound" };
  }
  if (seg.length === 3 && seg[1] === "tags" && seg[2]) {
    const tag = decodeURIComponent(seg[2]);
    return tags.includes(tag) ? { kind: "tag", tag } : { kind: "notFound" };
  }
  return { kind: "notFound" };
}

function metaOf(route: Route): Meta {
  switch (route.kind) {
    case "home":
      return {
        title: SITE_NAME,
        description:
          "morit958 のウェブサイト。鹿児島の大学院生。Web や技術に関することを書きます。",
        ogType: "website",
      };
    case "post":
      return {
        title: `${route.post.title} | ${SITE_NAME}`,
        description: route.post.description ?? route.post.title,
        ogType: "article",
      };
    case "tag":
      return {
        title: `#${route.tag} | ${SITE_NAME}`,
        description: `"#${route.tag}" タグの記事一覧。`,
        ogType: "website",
      };
    default:
      return {
        title: `404 | ${SITE_NAME}`,
        description: "ページが見つかりません。",
        ogType: "website",
      };
  }
}

/** Every path that gets prerendered to a static HTML file. */
export function allPaths(): string[] {
  return ["/", ...pagePosts.map(postHref), ...tags.map(tagHref)];
}

export type Head = {
  title: string;
  /** `<meta {attr}="{key}" content="{value}">` tags */
  meta: ["name" | "property", string, string][];
  canonical: string;
};

/**
 * Everything that goes in <head> for a page. Written into the HTML by the
 * prerender script and kept in sync on client-side navigation by useHead.
 */
export function headOf(pathname: string): Head {
  const meta = metaOf(resolveRoute(pathname));
  const url = new URL(pathname, SITE).href;
  return {
    title: meta.title,
    meta: [
      ["name", "description", meta.description],
      ["property", "og:title", meta.title],
      ["property", "og:description", meta.description],
      ["property", "og:type", meta.ogType],
      ["property", "og:url", url],
      ["property", "og:image", new URL(OG_IMAGE, SITE).href],
      ["name", "twitter:card", "summary_large_image"],
    ],
    canonical: url,
  };
}
