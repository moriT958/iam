/** Hatena Bookmark's own "B!" icon, linking to its add page for `url`. */
export function HatenaButton({ url }: { url: string }) {
  const href = `https://b.hatena.ne.jp/add?mode=confirm&url=${encodeURIComponent(url)}`;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      title="このエントリーをはてなブックマークに追加"
      className="flex size-11 items-center justify-center rounded-full hover:opacity-80"
    >
      <img
        src="https://b.st-hatena.com/images/v4/public/entry-button/button-only@2x.png"
        alt="このエントリーをはてなブックマークに追加"
        width={24}
        height={24}
      />
    </a>
  );
}
