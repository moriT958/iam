import githubIcon from "@/assets/github-icon.svg?raw";
import xIcon from "@/assets/x-icon.svg?raw";
import rssIcon from "@/assets/rss-icon.svg?raw";

const ICONS = { GitHub: githubIcon, X: xIcon, RSS: rssIcon } as const;

export type BrandIcon = keyof typeof ICONS;

/** Inline brand icons (lucide dropped brand logos). Sized by the parent. */
export function BrandIcon({ name }: { name: string }) {
  const svg = ICONS[name as BrandIcon];
  if (!svg) return null;
  return (
    <span
      aria-hidden="true"
      className="inline-flex size-4 items-center justify-center [&>svg]:size-full"
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
