import type { CaseStudy } from "@/content/types";
import { labels } from "./labels";
import { PhoneFrame, Shot, WindowFrame } from "./Shot";
import { TriageDiagram } from "./TriageDiagram";

// Media block of a case page: the diagram, or the screenshots arranged by device.
export function CaseMedia({ study }: { study: CaseStudy }) {
  if (study.diagram) {
    return (
      <div className="rounded-2xl bg-surface px-4 py-8 sm:px-10 sm:py-12">
        <TriageDiagram />
      </div>
    );
  }

  const desktops = study.shots.filter((s) => s.device === "desktop");
  const phones = study.shots.filter((s) => s.device === "mobile");
  if (!desktops.length && !phones.length) return null;

  // A single phone sits beside the desktop window; several phones form their own row.
  const sideBySide = desktops.length > 0 && phones.length === 1;

  // Several phones scroll sideways on narrow screens, so the row is a named, focusable
  // region the keyboard can scroll. A single phone never overflows and needs neither.
  const scrollerProps = sideBySide
    ? {}
    : {
        role: "region",
        "aria-label": `${study.title} ${labels.screenshots}`,
        tabIndex: 0,
      };

  return (
    <div
      className={
        sideBySide
          ? "grid gap-10 lg:grid-cols-[minmax(0,1fr)_14rem] lg:items-end"
          : "grid gap-10"
      }
    >
      {desktops.length > 0 && (
        <div className="grid gap-10">
          {desktops.map((shot) => (
            <figure key={shot.file}>
              <WindowFrame>
                <Shot
                  slug={study.slug}
                  shot={shot}
                  sizes={
                    sideBySide
                      ? "(min-width: 1152px) 800px, (min-width: 1024px) 60vw, 92vw"
                      : "(min-width: 1184px) 1100px, 92vw"
                  }
                />
              </WindowFrame>
              {shot.caption && (
                <figcaption className="mt-3 font-heading text-sm text-muted">
                  {shot.caption}
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      )}

      {phones.length > 0 && (
        <div
          {...scrollerProps}
          className={`-mx-5 overflow-x-auto px-5 pb-3 sm:-mx-8 sm:px-8 ${
            sideBySide ? "lg:mx-0 lg:overflow-visible lg:p-0" : "md:mx-0 md:overflow-visible md:p-0"
          }`}
        >
          <ul
            className={`flex snap-x snap-mandatory gap-5 ${
              sideBySide
                ? "lg:block"
                : "md:grid md:grid-cols-3 md:gap-8"
            }`}
          >
            {phones.map((shot) => (
              <li
                key={shot.file}
                className={`w-[62%] max-w-[15.5rem] shrink-0 snap-start ${
                  sideBySide ? "lg:w-full lg:max-w-none" : "md:w-auto md:max-w-none"
                }`}
              >
                <figure>
                  <PhoneFrame>
                    <Shot
                      slug={study.slug}
                      shot={shot}
                      sizes={
                        sideBySide
                          ? "(min-width: 1024px) 224px, 248px"
                          : "(min-width: 768px) 330px, 248px"
                      }
                    />
                  </PhoneFrame>
                  {shot.caption && (
                    <figcaption className="mt-3 font-heading text-sm text-muted">
                      {shot.caption}
                    </figcaption>
                  )}
                </figure>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
