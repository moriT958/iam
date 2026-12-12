import { useLocation } from "react-router";
import { Layout } from "@/components/Layout";
import { resolveRoute } from "@/lib/meta.ts";
import { HomePage } from "@/pages/HomePage";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { PostPage } from "@/pages/PostPage";
import { TagPage } from "@/pages/TagPage";

function Page() {
  const route = resolveRoute(useLocation().pathname);
  switch (route.kind) {
    case "home":
      return <HomePage />;
    case "post":
      return <PostPage post={route.post} />;
    case "tag":
      return <TagPage tag={route.tag} />;
    default:
      return <NotFoundPage />;
  }
}

export function App() {
  return (
    <Layout>
      <Page />
    </Layout>
  );
}
