import type { MDXComponents } from "mdx/types";
import Image, { type ImageProps } from "next/image";
import Link from "next/link";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    // Headings
    h1: ({ children }) => (
      <h1 className="mt-10 mb-4 font-[var(--font-heading)] text-[var(--color-text-heading)]">
        {children}
      </h1>
    ),
    h2: ({ children }) => (
      <h2 className="mt-10 mb-4 font-[var(--font-heading)] text-[var(--color-text-heading)]">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="mt-8 mb-3 font-[var(--font-heading)] text-[var(--color-text-heading)]">
        {children}
      </h3>
    ),

    // Paragraph
    p: ({ children }) => (
      <p className="mb-5 leading-[1.7] text-[var(--color-text-body)]">{children}</p>
    ),

    // Links
    a: ({ href, children }) => (
      <Link
        href={href ?? "#"}
        className="text-[var(--color-gold)] underline underline-offset-4 hover:text-[var(--color-gold-mid)] transition-colors"
      >
        {children}
      </Link>
    ),

    // Images
    img: (props) => (
      <Image
        className="rounded-[var(--radius-image)] my-8 w-full h-auto"
        sizes="(max-width: 768px) 100vw, 800px"
        width={800}
        height={450}
        {...(props as ImageProps)}
        alt={props.alt ?? ""}
      />
    ),

    // Code blocks — styled by rehype-pretty-code
    pre: ({ children }) => (
      <pre className="my-6 overflow-x-auto rounded-[var(--radius-button)] bg-[var(--color-bg-tertiary)] p-5 text-sm leading-relaxed">
        {children}
      </pre>
    ),

    // Inline code
    code: ({ children }) => (
      <code className="rounded px-1.5 py-0.5 bg-[var(--color-bg-tertiary)] text-[var(--color-gold)] text-[0.875em] font-mono">
        {children}
      </code>
    ),

    // Blockquote
    blockquote: ({ children }) => (
      <blockquote className="my-6 border-l-4 border-[var(--color-gold)] pl-5 italic text-[var(--color-text-muted)]">
        {children}
      </blockquote>
    ),

    // Lists
    ul: ({ children }) => (
      <ul className="mb-5 list-disc pl-6 space-y-2 text-[var(--color-text-body)]">
        {children}
      </ul>
    ),
    ol: ({ children }) => (
      <ol className="mb-5 list-decimal pl-6 space-y-2 text-[var(--color-text-body)]">
        {children}
      </ol>
    ),

    // Horizontal rule
    hr: () => <hr className="my-10 border-[var(--color-border)]" />,

    ...components,
  };
}
