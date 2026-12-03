import type { ReactNode } from "react";
import { labels } from "./labels";

type Props = {
  href: string;
  className?: string;
  children: ReactNode;
};

// External destinations open in the same tab. The icon marks visually that the link
// leaves the site; the visually hidden text says it to assistive technology.
// `noreferrer` also implies `noopener`.
export function ExternalLink({ href, className, children }: Props) {
  return (
    <a href={href} rel="noopener noreferrer" className={className}>
      {children}
      <span className="sr-only"> ({labels.externalLink})</span>
      <svg
        aria-hidden="true"
        viewBox="0 0 12 12"
        width="0.7em"
        height="0.7em"
        className="ml-1.5 inline-block shrink-0 align-baseline"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M3.5 2.5h6v6M9.5 2.5l-7 7" />
      </svg>
    </a>
  );
}
