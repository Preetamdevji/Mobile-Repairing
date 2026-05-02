import { blogPosts, type BlogPost } from "@/content/blog-posts";

export type { BlogPost };
export { blogPosts };

export const POSTS_PER_PAGE = 6;

export interface Heading {
  level: 2 | 3;
  text: string;
  id: string;
}

/** All posts sorted newest-first. */
export function getAllPosts(): BlogPost[] {
  return [...blogPosts].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

/** Related posts: prefer shared tags, fall back to most-recent. */
export function getRelatedPosts(currentSlug: string, limit = 3): BlogPost[] {
  const current = getPostBySlug(currentSlug);
  if (!current) return [];
  const others = getAllPosts().filter((p) => p.slug !== currentSlug);
  return others
    .map((p) => ({
      post: p,
      score: p.tags.filter((t) => current.tags.includes(t)).length,
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((s) => s.post);
}

export function getPostsPaginated(
  page: number
): { posts: BlogPost[]; totalPages: number } {
  const all = getAllPosts();
  const totalPages = Math.max(1, Math.ceil(all.length / POSTS_PER_PAGE));
  const start = (page - 1) * POSTS_PER_PAGE;
  return { posts: all.slice(start, start + POSTS_PER_PAGE), totalPages };
}

/** All unique tags derived from all posts. */
export function getAllTags(): string[] {
  return Array.from(new Set(blogPosts.flatMap((p) => p.tags)));
}

