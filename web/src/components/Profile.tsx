import { BrandIcon } from "@/components/RawSvg";
import { OG_IMAGE } from "@/lib/site.ts";

export type ProfileData = {
  user: string;
  handle: string;
  role: string;
  bio: string;
  links: { label: string; url: string; href: string }[];
};

/** Plain-text introduction, with the avatar on the right. */
export function Profile({ user, handle, role, bio, links }: ProfileData) {
  return (
    <section className="flex items-start gap-6 max-sm:gap-4">
      <div className="min-w-0 flex-1">
        <p className="text-[22px] leading-[1.35] font-bold tracking-[-0.3px] text-foreground max-sm:text-[20px]">
          {user}
          <span className="ml-2 text-sm font-normal text-muted-foreground">
            {handle}
          </span>
        </p>
        <p className="mt-1 text-[13px] text-muted-foreground">{role}</p>
        <p className="mt-3 text-[15px] leading-[1.75]">{bio}</p>
        <div className="mt-3.5 flex flex-wrap gap-2">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-(--pill-border) bg-(--pill-bg) px-3 py-1.5 text-xs hover:border-primary-border"
            >
              <BrandIcon name={link.label} />
              <span>{link.url}</span>
            </a>
          ))}
        </div>
      </div>
      <img
        src={OG_IMAGE}
        alt={user}
        width={88}
        height={88}
        className="size-22 flex-none rounded-full object-cover max-sm:size-16"
      />
    </section>
  );
}
