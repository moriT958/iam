import { useEffect, useRef, useState } from "react";
import { HeartIcon } from "lucide-react";
import { cn } from "@/lib/utils";

const STORAGE_PREFIX = "like:";

// localStorage can throw (private mode, blocked site data), so every access is
// guarded. Returns null when the stored state cannot be read.
function readLiked(slug: string): boolean | null {
  try {
    return localStorage.getItem(STORAGE_PREFIX + slug) === "1";
  } catch {
    return null;
  }
}

function writeLiked(slug: string, liked: boolean) {
  try {
    if (liked) localStorage.setItem(STORAGE_PREFIX + slug, "1");
    else localStorage.removeItem(STORAGE_PREFIX + slug);
  } catch {
    // The button still works for this visit; it just will not be remembered.
  }
}

async function request(slug: string, method: string): Promise<number> {
  const res = await fetch(`/api/likes/${encodeURIComponent(slug)}`, { method });
  if (!res.ok) throw new Error(`likes API responded ${res.status}`);
  return ((await res.json()) as { count: number }).count;
}

export function LikeButton({ slug }: { slug: string }) {
  const [count, setCount] = useState<number | null>(null);
  const [liked, setLiked] = useState(false);
  const [pending, setPending] = useState(false);
  // Mirror of `pending` for the storage listener, which must not re-subscribe.
  const pendingRef = useRef(false);

  useEffect(() => {
    let alive = true;
    setCount(null);
    setLiked(readLiked(slug) ?? false);

    const refresh = () =>
      request(slug, "GET")
        .then((n) => alive && setCount(n))
        // If the API is unreachable the button simply stays disabled.
        .catch(() => {});
    void refresh();

    // Another tab liked or un-liked this post: follow it, so this tab cannot
    // like the same post a second time.
    const onStorage = (e: StorageEvent) => {
      if (e.key !== STORAGE_PREFIX + slug || pendingRef.current) return;
      setLiked(e.newValue === "1");
      void refresh();
    };
    window.addEventListener("storage", onStorage);
    return () => {
      alive = false;
      window.removeEventListener("storage", onStorage);
    };
  }, [slug]);

  const onClick = async () => {
    if (count === null || pendingRef.current) return;

    // The stored state is shared by every tab; trust it over this tab's memory.
    const wasLiked = readLiked(slug) ?? liked;
    const nextLiked = !wasLiked;
    const prev = { count, liked: wasLiked };

    pendingRef.current = true;
    setPending(true);
    setLiked(nextLiked);
    setCount(Math.max(0, count + (nextLiked ? 1 : -1)));
    // Write before the request, not after, so a second tab clicking while this
    // one is still waiting for the server already sees the new state.
    writeLiked(slug, nextLiked);

    try {
      setCount(await request(slug, nextLiked ? "POST" : "DELETE"));
    } catch {
      setCount(prev.count);
      setLiked(prev.liked);
      writeLiked(slug, prev.liked);
    } finally {
      pendingRef.current = false;
      setPending(false);
    }
  };

  return (
    <div className="flex flex-col items-center gap-1">
      <button
        type="button"
        aria-pressed={liked}
        aria-label="いいね"
        disabled={count === null || pending}
        onClick={() => void onClick()}
        className={cn(
          "flex size-11 cursor-pointer items-center justify-center rounded-full border bg-background text-muted-foreground shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary enabled:hover:border-pink-border enabled:hover:text-pink disabled:cursor-default disabled:opacity-60",
          liked &&
            "border-pink-border bg-[linear-gradient(var(--pink-soft),var(--pink-soft))] text-pink",
        )}
      >
        <HeartIcon className={cn("size-5", liked && "fill-current")} />
      </button>
      <span
        className={cn(
          "text-xs font-semibold text-muted-foreground",
          liked && "text-pink",
        )}
        aria-live="polite"
      >
        {count === null ? "-" : count}
      </span>
    </div>
  );
}
