import Link from "next/link";
import { site } from "@/content/site";
import { labels } from "./labels";

type Props = {
  /** "home" marks the name as the current page; "work" marks the Work entry. */
  current?: "home" | "work";
};

const navLink =
  "inline-flex min-h-11 items-center font-heading text-[0.9rem] font-medium text-muted transition-colors hover:text-ink sm:text-[0.95rem]";

export function Header({ current }: Props) {
  const items = [
    { label: labels.work, href: site.hero.actions.work.href, key: "work" },
    { label: site.experience.heading, href: "#experience" },
    { label: site.skills.heading, href: "#skills" },
    { label: site.about.heading, href: "#about" },
    { label: site.contact.heading, href: site.hero.actions.contact.href },
  ];

  return (
    <header className="wrap pt-2 sm:pt-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <Link
          href="/"
          aria-current={current === "home" ? "page" : undefined}
          className="inline-flex min-h-11 items-center font-heading text-[1.05rem] font-bold tracking-tight"
        >
          {site.name}
        </Link>
        <nav aria-label={labels.primaryNav}>
          <ul className="flex flex-wrap gap-x-4 sm:gap-x-6">
            {items.map((item) => (
              <li key={item.label}>
                <a
                  href={`/${item.href}`}
                  aria-current={item.key === current ? "true" : undefined}
                  className={`${navLink} ${item.key === current ? "!text-ink" : ""}`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
