import fs from "fs";
import path from "path";
import type { Heading } from "@/lib/blog";

/**
 * Server-only utilities for blog — imports Node.js built-ins.
 * Never import this file from client components.
 */

/**
 * Extracts H2/H3 headings from the raw MDX source file.
 * IDs approximate rehype-slug output (lowercased, spaces→hyphens, punct stripped).
 */
export function extractHeadings(mdxFilename: string): Heading[] {
  const filePath = path.join(process.cwd(), "content/blog-mdx", mdxFilename);
  const source = fs.readFileSync(filePath, "utf-8");
  const regex = /^(#{2,3})\s+(.+)$/gm;
  const headings: Heading[] = [];
  let match: RegExpExecArray | null;
  while ((match = regex.exec(source)) !== null) {
    const level = (match[1]?.length ?? 2) as 2 | 3;
    const text = (match[2] ?? "").trim();
    const id = text
      .toLowerCase()
      .replace(/[^\w\s-]/g, "")
      .trim()
      .replace(/\s+/g, "-");
    headings.push({ level, text, id });
  }
  return headings;
}
