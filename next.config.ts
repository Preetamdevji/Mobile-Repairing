import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
  output: "export",
  pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],
  images: {
    unoptimized: true, // required for static export
  },
  trailingSlash: true,
  devIndicators: false,
};

// Turbopack requires plugin names as strings (functions are not serializable to Rust).
// rehype-pretty-code options must be plain serializable objects.
const withMDX = createMDX({
  options: {
    remarkPlugins: ["remark-gfm"],
    rehypePlugins: [
      "rehype-slug",
      ["rehype-autolink-headings", { behavior: "wrap" }],
      ["rehype-pretty-code", { theme: "one-dark-pro", keepBackground: true }],
    ],
  },
});

export default withMDX(nextConfig);
