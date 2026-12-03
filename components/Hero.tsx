import { site } from "@/content/site";
import { DownloadLink } from "./DownloadLink";

// `site.title` is "<name> — <role>"; the role is shown under the name.
const role = site.title.split(" — ")[1] ?? site.title;

export function Hero() {
  const { actions } = site.hero;
  const [first, ...rest] = site.name.split(" ");

  return (
    <section aria-labelledby="hero-title" className="wrap pb-16 pt-12 sm:pt-20 lg:pb-24 lg:pt-28">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
        <h1
          id="hero-title"
          className="text-[clamp(4.25rem,19vw,11.5rem)] font-bold leading-[0.88] tracking-[-0.012em] [font-variation-settings:'wdth'_90] lg:col-span-7"
        >
          <span className="block">{first}</span> <span className="block">{rest.join(" ")}</span>
        </h1>

        <div className="lg:col-span-5 lg:pb-3">
          <p className="font-heading text-xl font-semibold text-accent sm:text-2xl">{role}</p>
          <p className="mt-4 max-w-[30rem] text-xl leading-snug sm:text-2xl">
            {site.hero.valueLine}
          </p>
          <p className="mt-4 font-heading text-[0.95rem] text-muted">{site.hero.location}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={actions.work.href} className="btn btn-primary">
              {actions.work.label}
            </a>
            <DownloadLink href={actions.cv.href} className="btn">
              {actions.cv.label}
            </DownloadLink>
            <a href={actions.contact.href} className="btn">
              {actions.contact.label}
            </a>
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="ruler mt-14 lg:mt-20" />
    </section>
  );
}
