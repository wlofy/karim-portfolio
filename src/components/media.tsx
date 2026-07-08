import type { Post } from "@/lib/content";
import { clsx } from "@/lib/clsx";

const bucketStyle: Record<Post["bucket"], string> = {
  Reel: "bg-accent text-paper",
  Community: "bg-ink text-paper",
  Conversion: "bg-paper-2 text-ink ring-1 ring-inset ring-ink/20",
};

/**
 * Annotated Instagram post tile.
 *
 * The thumbnail is a styled placeholder by default. To show the real post,
 * either:
 *   1. drop a screenshot at /public/work/<slug>/posts/<n>.jpg and pass `image`, or
 *   2. embed Instagram's official <blockquote> code (see /work/<slug> notes).
 * The whole tile links out to the live post regardless.
 */
export function PostTile({
  post,
  index,
  image,
}: {
  post: Post;
  index: number;
  image?: string;
}) {
  const thumb = image ?? post.image;
  return (
    <a
      href={post.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-paper transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_50px_-30px_rgba(23,20,15,0.5)]"
    >
      <div className="relative aspect-square overflow-hidden bg-paper-2">
        {thumb ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={thumb}
            alt={post.takeaway}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className={clsx("absolute inset-0", placeholderGradient(index))}>
            <div className="flex h-full items-center justify-center">
              <span className="display text-5xl text-paper/25">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>
          </div>
        )}
        <span
          className={clsx(
            "absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-medium",
            bucketStyle[post.bucket],
          )}
        >
          {post.bucket}
        </span>
        <span className="absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-paper/90 text-ink opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          ↗
        </span>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <p className="font-medium leading-snug text-ink">{post.takeaway}</p>
        <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted">
          {post.context}
        </p>
        {post.stat ? (
          <p className="mt-3 text-sm font-medium text-accent">{post.stat}</p>
        ) : null}
      </div>
    </a>
  );
}

/**
 * Generic media placeholder slot for a case-study hero / execution grid.
 * Swap for a real <img> or Instagram embed when assets are ready.
 */
export function MediaSlot({
  label,
  caption,
  index = 0,
  className,
  ratio = "aspect-[4/5]",
}: {
  label?: string;
  caption?: string;
  index?: number;
  className?: string;
  ratio?: string;
}) {
  return (
    <figure className={clsx("overflow-hidden rounded-2xl", className)}>
      <div className={clsx("relative", ratio, placeholderGradient(index))}>
        <div className="absolute inset-0 flex items-center justify-center p-6 text-center">
          <span className="text-sm font-medium text-paper/70">
            {label ?? "Add media"}
          </span>
        </div>
      </div>
      {caption ? (
        <figcaption className="mt-2 text-sm text-muted">{caption}</figcaption>
      ) : null}
    </figure>
  );
}

function placeholderGradient(index: number) {
  const gradients = [
    "bg-[linear-gradient(135deg,#f0704f,#c2361f)]",
    "bg-[linear-gradient(135deg,#3a5566,#16232e)]",
    "bg-[linear-gradient(135deg,#c99a3f,#5e3f14)]",
    "bg-[linear-gradient(135deg,#e5452b,#7c2413)]",
    "bg-[linear-gradient(135deg,#4a6b5e,#1e2f28)]",
    "bg-[linear-gradient(135deg,#8a5a7c,#3a1f33)]",
  ];
  return gradients[index % gradients.length];
}
