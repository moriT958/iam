import { Link } from "react-router";
import { Content } from "@/components/Content";
import { PageHeading } from "@/components/PageHeading";

export function NotFoundPage() {
  return (
    <Content>
      <PageHeading title="404 not found">
        <Link to="/" className="hover:text-foreground">
          ← home
        </Link>
      </PageHeading>
    </Content>
  );
}
