// Shape of every editable text, number and link on the site. Components read only
// from `site` (content/site.ts); nothing user-facing is hard-coded in JSX.

export type Link = {
  label: string;
  href: string;
};

/**
 * A screenshot stored under public/work/<slug>/. `file` is the base name without
 * extension: the build generates `<file>-<width>.avif` and `<file>-<width>.webp`
 * variants, so `width` and `height` are the intrinsic size of the source image.
 */
export type Shot = {
  file: string;
  alt: string;
  width: number;
  height: number;
  device: "mobile" | "desktop";
  caption?: string;
};

export type Metric = {
  value: string;
  label: string;
};

/** A block of a case-study page: a heading followed by paragraphs and/or bullets. */
export type CaseSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
};

export type CaseSlug = "casabor" | "triage-agent" | "blue-ledger" | "pitch-shifter";

export type CaseStudy = {
  slug: CaseSlug;
  /** Short label above the title, e.g. "Co-founder · Live product", "Case study", "Demo". */
  kind: string;
  title: string;
  /** One or two sentences for the home-page card. */
  summary: string;
  role: string;
  period?: string;
  stack: string[];
  metrics?: Metric[];
  /** Date the metrics refer to, shown next to them, e.g. "As of November 2026". */
  metricsAsOf?: string;
  /** Main call to action. Absent when there is nothing public to link to. */
  primaryLink?: Link;
  secondaryLinks?: Link[];
  /** Note shown next to the primary link, e.g. a cold-start warning. */
  linkNote?: string;
  shots: Shot[];
  /** True when the page shows the generic architecture diagram in place of screenshots. */
  diagram?: boolean;
  sections: CaseSection[];
  /** Closing takeaway, rendered as a pull quote at the end of the page. */
  lesson?: string;
  seo: {
    title: string;
    description: string;
  };
};

export type ExperienceItem = {
  company: string;
  /** Qualifier shown after the company, e.g. "via Folder IT". */
  companyNote?: string;
  role: string;
  start: string;
  end: string;
  summary: string[];
};

export type SkillGroup = {
  name: string;
  items: string[];
};

export type Site = {
  url: string;
  name: string;
  title: string;
  description: string;
  hero: {
    valueLine: string;
    location: string;
    actions: {
      work: Link;
      cv: Link;
      contact: Link;
    };
  };
  work: {
    heading: string;
    intro?: string;
    cases: CaseStudy[];
  };
  experience: {
    heading: string;
    items: ExperienceItem[];
    education: string[];
  };
  skills: {
    heading: string;
    groups: SkillGroup[];
  };
  about: {
    heading: string;
    paragraphs: string[];
  };
  contact: {
    heading: string;
    intro: string;
    email: string;
    linkedin: Link;
    github: Link;
    cv: Link;
  };
};
