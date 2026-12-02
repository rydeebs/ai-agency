import Link from "next/link";
import type { ReactNode } from "react";

const linkPattern = /\[([^\]]+)\]\(([^)]+)\)/g;

/** Renders text with inline Markdown links ([label](href)) as Next links. */
export function RichText({ text, linkClassName }: { text: string; linkClassName?: string }): ReactNode {
  const parts: ReactNode[] = [];
  let lastIndex = 0;
  for (const match of text.matchAll(linkPattern)) {
    const [whole, label, href] = match;
    const index = match.index ?? 0;
    if (index > lastIndex) parts.push(text.slice(lastIndex, index));
    parts.push(
      href.startsWith("/") ? (
        <Link key={`${href}-${index}`} href={href} className={linkClassName}>
          {label}
        </Link>
      ) : (
        <a key={`${href}-${index}`} href={href} className={linkClassName} rel="noreferrer" target="_blank">
          {label}
        </a>
      ),
    );
    lastIndex = index + whole.length;
  }
  if (lastIndex < text.length) parts.push(text.slice(lastIndex));
  return <>{parts}</>;
}
