import { HatenaButton } from "@/components/HatenaButton";
import { LikeButton } from "@/components/LikeButton";
import { XShareButton } from "@/components/XShareButton";
import { postHref } from "@/lib/posts.ts";
import { SITE } from "@/lib/site.ts";

/**
 * Like, Hatena Bookmark and share on X, stacked and fixed to the left of the text column
 * (64px from the text, so it stays out of the way while reading). Below
 * lg there is no room beside the column, so they sit in the bottom-right
 * corner above the search button (SearchButton.tsx).
 */
export function PostActions({ slug, title }: { slug: string; title: string }) {
  const url = new URL(postHref({ id: slug }), SITE).href;
  return (
    <div className="fixed right-6 bottom-[calc(1.5rem+52px+env(safe-area-inset-bottom))] z-100 flex flex-col items-center gap-4 max-sm:right-4 max-sm:bottom-[calc(1rem+52px+env(safe-area-inset-bottom))] lg:top-45 lg:right-auto lg:bottom-auto lg:max-xl:left-[calc(max(112px,100%-1052px)-72px)] xl:left-[calc(50%-482px)]">
      <LikeButton slug={slug} />
      <HatenaButton url={url} />
      <XShareButton url={url} title={title} />
    </div>
  );
}
