import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { site } from "@/content/site";
import { CaseMedia } from "@/components/CaseMedia";
import { ExternalLink } from "@/components/ExternalLink";
import { labels } from "@/components/labels";
import { Metrics } from "@/components/Metrics";
import { Shell } from "@/components/Shell";

// Only the slugs in `site.work.cases` exist; anything else is a 404.
export const dynamicParams = false;

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return site.work.cases.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = site.work.cases.find((c) => c.slug === slug);
  if (!study) return {};
  const url = `/work/${study.slug}`;
  const imageAlt = `${study.title} — ${site.name}`;
  return {
    title: study.seo.title,
    description: study.seo.description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: site.name,
      title: study.seo.title,
      description: study.seo.description,
      url,
      locale: "en_US",
      images: [{ url: `${url}/opengraph-image`, width: 1200, height: 630, alt: imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: study.seo.title,
      description: study.seo.description,
      images: [{ url: `${url}/twitter-image`, width: 1200, height: 630, alt: imageAlt }],
    },
  };
}

export default async function CasePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const study = site.work.cases.find((c) => c.slug === slug);
  if (!study) notFound();

  const others = site.work.cases.filter((c) => c.slug !== study.slug);

  return (
    <Shell current="work">
      <article className="wrap pb-8 pt-6 sm:pt-10">
        <Link
          href="/#work"
          className="-ml-1 inline-flex min-h-11 items-center gap-2 px-1 font-heading text-[0.95rem] font-medium text-muted transition-colors hover:text-ink"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 16 10"
            width="1em"
            height="0.65em"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M15 5H2M6 1L2 5l4 4" />
          </svg>
          {labels.backToWork}
        </Link>

        <header className="mt-8 grid gap-10 lg:mt-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8">
            <p className="font-heading text-[0.95rem] font-semibold text-accent">{study.kind}</p>
            <h1 className="mt-3 text-[clamp(2.5rem,7vw,4.75rem)] font-bold leading-[0.98] tracking-[-0.02em] [text-wrap:wrap] [font-variation-settings:'wdth'_84]">
              {study.title}
            </h1>
            <p className="mt-6 max-w-[40rem] text-xl leading-snug">{study.role}</p>
            {study.period && (
              <p className="mt-1 font-heading text-[0.95rem] text-muted">{study.period}</p>
            )}
          </div>

          <div className="flex flex-col gap-8 lg:col-span-4 lg:justify-end lg:pb-1">
            {study.metrics && (
              <Metrics metrics={study.metrics} asOf={study.metricsAsOf} size="case" />
            )}
            {(study.primaryLink || study.secondaryLinks) && (
              <div>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                  {study.primaryLink && (
                    <ExternalLink href={study.primaryLink.href} className="btn btn-primary">
                      {study.primaryLink.label}
                    </ExternalLink>
                  )}
                  {study.secondaryLinks?.map((link) => (
                    <ExternalLink
                      key={link.href}
                      href={link.href}
                      className="inline-flex min-h-11 items-center font-heading text-[0.95rem] font-medium text-muted underline decoration-line-strong underline-offset-4 hover:text-ink"
                    >
                      {link.label}
                    </ExternalLink>
                  ))}
                </div>
                {study.linkNote && (
                  <p className="mt-3 max-w-[26rem] font-heading text-sm text-muted">
                    {study.linkNote}
                  </p>
                )}
              </div>
            )}
          </div>
        </header>

        <div className="mt-10 border-t border-line pt-5 lg:mt-14">
          <h2 className="sr-only">{labels.stack}</h2>
          <ul className="tags tags-quiet">
            {study.stack.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="mt-12 lg:mt-16">
          <CaseMedia study={study} />
        </div>

        <div className="mt-16 lg:mt-24">
          {study.sections.map((section) => (
            <section
              key={section.heading}
              className="section-grid border-t border-line py-10 first:border-t-0 lg:py-14"
            >
              <h2 className="font-heading text-2xl font-bold [font-variation-settings:'wdth'_90] lg:pt-1">
                {section.heading}
              </h2>
              <div className="measure space-y-4">
                {section.paragraphs?.map((p) => <p key={p}>{p}</p>)}
                {section.bullets && (
                  <ul className="list-disc space-y-2.5 pl-5 marker:text-accent">
                    {section.bullets.map((b) => (
                      <li key={b} className="pl-1">
                        {b}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </section>
          ))}
        </div>

        {study.lesson && (
          <figure className="mt-10 border-t border-line pt-12 lg:mt-14 lg:pt-16">
            <blockquote className="max-w-[48rem] border-l-4 border-accent pl-6 font-heading text-[clamp(1.5rem,3.2vw+0.5rem,2.5rem)] font-semibold leading-[1.2] tracking-[-0.015em] sm:pl-10">
              <p className="text-balance">{study.lesson}</p>
            </blockquote>
          </figure>
        )}
      </article>

      <section aria-labelledby="more-work-title" className="section mt-16">
        <div className="wrap">
          <h2 id="more-work-title" className="font-heading text-xl font-bold">
            {labels.moreWork}
          </h2>
          <ul className="mt-6 grid gap-6 md:grid-cols-2">
            {others.map((other) => (
              <li key={other.slug} className="relative rounded-2xl bg-surface p-6 sm:p-8">
                <p className="font-heading text-sm font-medium text-muted">{other.kind}</p>
                <p className="mt-1 text-2xl font-bold font-heading">
                  <Link href={`/work/${other.slug}`} className="card-link">
                    {other.title}
                  </Link>
                </p>
                <p className="mt-3 text-[1rem] leading-relaxed text-muted">{other.summary}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </Shell>
  );
}
