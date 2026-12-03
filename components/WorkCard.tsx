import Link from "next/link";
import type { CaseStudy } from "@/content/types";
import { labels } from "./labels";
import { Metrics } from "./Metrics";
import { PhoneFrame, Shot, WindowFrame } from "./Shot";
import { TriageDiagramMini } from "./TriageDiagram";

// Visual of a card: a desktop window with a phone overlapping it, or the compact
// diagram when the case has no screenshots. The title link names the card.
function CardVisual({ study }: { study: CaseStudy }) {
  const desktop = study.shots.find((s) => s.device === "desktop");
  const phone = study.shots.find((s) => s.device === "mobile");

  if (study.diagram) {
    return (
      <div className="flex aspect-[4/3] items-center justify-center rounded-2xl bg-surface p-6 sm:aspect-[16/11] sm:p-10">
        <div className="stage-lift w-full">
          <TriageDiagramMini />
        </div>
      </div>
    );
  }

  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-surface sm:aspect-[16/11]">
      {desktop && (
        <div className="stage-lift absolute left-[6%] top-[10%] w-[76%]">
          <WindowFrame>
            <Shot
              slug={study.slug}
              shot={desktop}
              sizes="(min-width: 1024px) 420px, (min-width: 640px) 55vw, 72vw"
            />
          </WindowFrame>
        </div>
      )}
      {phone && (
        <div className="stage-lift absolute right-[6%] top-[22%] w-[24%]">
          <PhoneFrame>
            <Shot
              slug={study.slug}
              shot={phone}
              alt=""
              sizes="(min-width: 1024px) 140px, 24vw"
            />
          </PhoneFrame>
        </div>
      )}
    </div>
  );
}

export function WorkCard({ study }: { study: CaseStudy }) {
  return (
    <article className="card relative grid gap-8 border-t border-line py-12 first:border-t-0 first:pt-0 lg:grid-cols-12 lg:items-center lg:gap-14 lg:py-16 lg:first:pt-0 last:pb-0 lg:last:pb-0">
      <div className="lg:col-span-5">
        <p className="font-heading text-sm font-medium text-muted">{study.kind}</p>
        <h3 className="mt-2 text-3xl font-bold [text-wrap:wrap] sm:text-4xl">
          <Link href={`/work/${study.slug}`} className="card-link">
            {study.title}
          </Link>
        </h3>
        <p className="mt-4 max-w-[34rem]">{study.summary}</p>
        {study.metrics && (
          <div className="mt-6">
            <Metrics metrics={study.metrics} asOf={study.metricsAsOf} size="card" />
          </div>
        )}
        <p className="mt-6 font-heading text-[0.95rem] font-semibold text-accent">
          {labels.viewCase}
          <svg
            aria-hidden="true"
            viewBox="0 0 16 10"
            width="1em"
            height="0.65em"
            className="ml-2 inline-block"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M1 5h13M10 1l4 4-4 4" />
          </svg>
        </p>
      </div>
      <div className="lg:col-span-7">
        <CardVisual study={study} />
      </div>
    </article>
  );
}
