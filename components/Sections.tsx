import { site } from "@/content/site";
import { DownloadLink } from "./DownloadLink";
import { ExternalLink } from "./ExternalLink";
import { labels } from "./labels";
import { WorkCard } from "./WorkCard";

export function WorkSection() {
  const { work } = site;
  return (
    <section id="work" aria-labelledby="work-title" className="section">
      <div className="wrap">
        <h2 id="work-title" className="section-title">
          {work.heading}
        </h2>
        {work.intro && <p className="mt-4 max-w-[36rem] text-muted">{work.intro}</p>}
        <div className="mt-12 lg:mt-16">
          {work.cases.map((study) => (
            <WorkCard key={study.slug} study={study} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function ExperienceSection() {
  const { experience } = site;
  return (
    <section id="experience" aria-labelledby="experience-title" className="section">
      <div className="wrap section-grid">
        <h2 id="experience-title" className="section-title">
          {experience.heading}
        </h2>
        <div>
          <ol className="relative border-l border-line-strong">
            {experience.items.map((item) => (
              <li key={item.company} className="relative pb-10 pl-6 last:pb-0 sm:pl-8">
                <span
                  aria-hidden="true"
                  className="absolute -left-[5px] top-[0.55rem] size-[9px] rounded-full bg-accent"
                />
                <p className="font-heading text-sm text-muted [font-variant-numeric:tabular-nums]">
                  {item.start} – {item.end}
                </p>
                <div className="mt-1 max-w-[38rem]">
                  <h3 className="text-xl font-bold sm:text-2xl">
                    {item.company}
                    {item.companyNote && (
                      <>
                        {" "}
                        <span className="ml-1 text-base font-medium text-muted">
                          {item.companyNote}
                        </span>
                      </>
                    )}
                  </h3>
                  <p className="font-heading font-medium">{item.role}</p>
                  <div className="mt-3 space-y-3 text-[1rem] leading-relaxed text-muted sm:text-[1.0625rem]">
                    {item.summary.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-12 max-w-[38rem] border-t border-line pt-6">
            <h3 className="font-heading text-base font-bold">{labels.education}</h3>
            <ul className="mt-3 space-y-1 text-[1rem] text-muted">
              {experience.education.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SkillsSection() {
  const { skills } = site;
  return (
    <section id="skills" aria-labelledby="skills-title" className="section">
      <div className="wrap section-grid">
        <h2 id="skills-title" className="section-title">
          {skills.heading}
        </h2>
        <div className="grid gap-x-12 gap-y-9 sm:grid-cols-2">
          {skills.groups.map((group) => (
            <div key={group.name} className={group.items.length > 6 ? "sm:col-span-2" : ""}>
              <h3 className="mb-3 text-lg font-bold">{group.name}</h3>
              <ul className="tags">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AboutSection() {
  const { about } = site;
  return (
    <section id="about" aria-labelledby="about-title" className="section">
      <div className="wrap section-grid">
        <h2 id="about-title" className="section-title">
          {about.heading}
        </h2>
        <div className="measure space-y-5 text-[1.1875rem] leading-[1.7] sm:text-[1.25rem]">
          {about.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ContactSection() {
  const { contact } = site;
  return (
    <section id="contact" aria-labelledby="contact-title" className="section">
      <div className="wrap section-grid">
        <h2 id="contact-title" className="section-title">
          {contact.heading}
        </h2>
        <div>
          <p className="measure">{contact.intro}</p>
          <p className="mt-6">
            <a
              href={`mailto:${contact.email}`}
              className="link inline-block min-h-11 break-all py-1 font-heading text-[clamp(1.5rem,6vw,2.75rem)] font-bold leading-tight tracking-tight"
            >
              {contact.email}
            </a>
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ExternalLink href={contact.linkedin.href} className="btn">
              {contact.linkedin.label}
            </ExternalLink>
            <DownloadLink href={contact.cv.href} className="btn">
              {contact.cv.label}
            </DownloadLink>
          </div>
        </div>
      </div>
    </section>
  );
}
