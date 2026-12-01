import Link from "next/link";
import { toolDirectory } from "../tools/toolDirectory";

export interface RelatedLink {
  href: string;
  title: string;
  description: string;
}

export function toolLink(href: string): RelatedLink | undefined {
  const tool = toolDirectory.find((entry) => entry.href === href);
  return tool ? { href: tool.href, title: tool.title, description: tool.description } : undefined;
}

export function RelatedLinks({ heading, links }: { heading: string; links: RelatedLink[] }) {
  if (links.length === 0) return null;
  return (
    <>
      <h2>{heading}</h2>
      <div className="content-cards">
        {links.map((link) => (
          <Link key={link.href} className="content-card" href={link.href}>
            <strong>{link.title}</strong>
            <span>{link.description}</span>
          </Link>
        ))}
      </div>
    </>
  );
}
