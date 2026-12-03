import { site } from "@/content/site";
import { ExternalLink } from "./ExternalLink";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="wrap flex flex-col gap-1 py-8 font-heading text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {site.name}
        </p>
        <ExternalLink
          href={site.contact.github.href}
          className="inline-flex min-h-11 items-center underline decoration-line-strong underline-offset-4 hover:text-ink"
        >
          {site.contact.github.label}
        </ExternalLink>
      </div>
    </footer>
  );
}
