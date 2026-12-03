import type { ReactNode } from "react";
import { labels } from "./labels";

type Props = {
  href: string;
  className?: string;
  children: ReactNode;
};

// The file served at `href` is a PDF; the format is part of the accessible name so
// it is announced before the download starts.
export function DownloadLink({ href, className, children }: Props) {
  return (
    <a href={href} download className={className}>
      {children}
      <span className="sr-only"> ({labels.pdf})</span>
    </a>
  );
}
