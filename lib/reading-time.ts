import readingTime from "reading-time";
import fs from "fs";
import path from "path";

/** Reads the MDX source file and returns a formatted reading time string, e.g. "7 min read". */
export function getReadingTime(mdxFilename: string): string {
  const filePath = path.join(process.cwd(), "content/blog-mdx", mdxFilename);
  const source = fs.readFileSync(filePath, "utf-8");
  const { minutes } = readingTime(source);
  return `${Math.ceil(minutes)} min read`;
}
