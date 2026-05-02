"use client";

import { useState } from "react";
import { FaXTwitter, FaLinkedin, FaLink } from "react-icons/fa6";

interface ShareButtonsProps {
  title: string;
  url: string;
}

export function ShareButtons({ title, url }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false);

  function copyLink() {
    navigator.clipboard.writeText(url).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  const twitterHref = `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`;
  const linkedinHref = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;

  const iconClass =
    "inline-flex items-center gap-2 px-4 py-2 rounded-[var(--radius-button)] text-sm font-medium border border-[var(--color-border)] text-[var(--color-text-muted)] transition-all duration-200 hover:border-[var(--color-gold)]/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)]";

  return (
    <div className="flex flex-wrap items-center gap-3">
      <span className="text-xs font-semibold uppercase tracking-widest text-[var(--color-text-muted)]">
        Share
      </span>
      <a
        href={twitterHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Share on X (Twitter)"
        className={iconClass}
      >
        <FaXTwitter size={14} aria-hidden="true" /> X
      </a>
      <a
        href={linkedinHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Share on LinkedIn"
        className={iconClass}
      >
        <FaLinkedin size={14} aria-hidden="true" /> LinkedIn
      </a>
      <button
        type="button"
        onClick={copyLink}
        aria-label="Copy link to clipboard"
        className={iconClass}
      >
        <FaLink size={14} aria-hidden="true" />
        {copied ? "Copied!" : "Copy Link"}
      </button>
    </div>
  );
}
