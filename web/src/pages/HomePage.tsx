import { Activities } from "@/components/Activities";
import { Content } from "@/components/Content";
import { Profile, type ProfileData } from "@/components/Profile";
import { posts } from "@/lib/posts.ts";

const profile: ProfileData = {
  user: "Morita Kohei",
  handle: "moriT958",
  role: "鹿児島大学 理工学研究科",
  bio: "Web アプリケーションエンジニア．趣味は散歩です．Go をよく書いています．",
  links: [
    {
      label: "GitHub",
      url: "github.com/moriT958",
      href: "https://github.com/moriT958",
    },
    { label: "X", url: "@morita_kagshm", href: "https://x.com/morita_kagshm" },
    { label: "RSS", url: "/rss.xml", href: "/rss.xml" },
  ],
};

export function HomePage() {
  return (
    <Content top={36}>
      <Profile {...profile} />
      <Activities posts={posts} />
    </Content>
  );
}
