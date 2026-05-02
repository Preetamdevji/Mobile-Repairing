import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui";
import type { BlogPost } from "@/content/blog-posts";

interface BlogCardProps {
  post: BlogPost;
}

export function BlogCard({ post }: BlogCardProps) {
  const displayTag = post.tags[0] ?? "";

  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex flex-col rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-bg-tertiary)] overflow-hidden transition-all duration-300 hover:border-[var(--color-gold)]/35 hover:[box-shadow:0_0_32px_rgba(255,215,0,0.1)] hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)]"
      aria-label={`Read article: ${post.title}`}
    >
      {/* Cover — 16:9 */}
      <div className="relative aspect-video overflow-hidden bg-[var(--color-bg-secondary)]">
        <Image
          src={post.coverImage}
          alt={`${post.title} cover image`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        {displayTag && (
          <span className="absolute top-3 left-3">
            <Badge variant="gold">{displayTag}</Badge>
          </span>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-col gap-2 p-5 flex-1">
        <h3 className="[font-family:var(--font-heading)] font-bold text-[var(--color-text-heading)] text-lg leading-snug line-clamp-2">
          {post.title}
        </h3>
        <p className="text-sm text-[var(--color-text-muted)] line-clamp-2 flex-1">
          {post.excerpt}
        </p>
        <div className="flex items-center gap-3 mt-auto pt-3 text-xs text-[var(--color-text-muted)]">
          <time dateTime={post.date}>
            {new Date(post.date).toLocaleDateString("en-US", {
              year: "numeric",
              month: "short",
              day: "numeric",
            })}
          </time>
          <span aria-hidden="true">·</span>
          <span>{post.readingTime}</span>
        </div>
      </div>
    </Link>
  );
}
