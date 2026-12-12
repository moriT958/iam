import { BrandIcon } from "@/components/RawSvg";

/** Opens X's compose screen with the post's title and URL filled in. */
export function XShareButton({ url, title }: { url: string; title: string }) {
  const href = `https://x.com/intent/post?${new URLSearchParams({ text: title, url })}`;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="X でシェア"
      title="X でシェア"
      className="flex size-11 items-center justify-center rounded-full text-foreground hover:opacity-70 max-lg:border max-lg:bg-background max-lg:shadow-xs [&_span]:size-5.5"
    >
      <BrandIcon name="X" />
    </a>
  );
}
