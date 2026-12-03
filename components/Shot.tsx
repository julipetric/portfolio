import type { CaseSlug, Shot as ShotData } from "@/content/types";

// Output widths of the image pipeline: <file>-<width>.avif and .webp under
// public/work/<slug>/. Phone shots are 780 px wide at source, desktop shots 1440.
const WIDTHS = {
  mobile: [390, 780],
  desktop: [720, 1440],
} as const;

type Props = {
  slug: CaseSlug;
  shot: ShotData;
  /** `sizes` attribute: the rendered width of the image at each breakpoint. */
  sizes: string;
  /** Overrides the shot's alt text; "" marks the image as decorative. */
  alt?: string;
  eager?: boolean;
};

function srcSet(slug: CaseSlug, file: string, ext: "avif" | "webp", widths: readonly number[]) {
  return widths.map((w) => `/work/${slug}/${file}-${w}.${ext} ${w}w`).join(", ");
}

export function Shot({ slug, shot, sizes, alt, eager }: Props) {
  const widths = WIDTHS[shot.device];
  const largest = widths[widths.length - 1];

  return (
    <picture>
      <source
        type="image/avif"
        srcSet={srcSet(slug, shot.file, "avif", widths)}
        sizes={sizes}
      />
      <img
        src={`/work/${slug}/${shot.file}-${largest}.webp`}
        srcSet={srcSet(slug, shot.file, "webp", widths)}
        sizes={sizes}
        width={shot.width}
        height={shot.height}
        alt={alt ?? shot.alt}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className="block h-auto w-full"
      />
    </picture>
  );
}

/** Desktop screenshot in a window: a thin title bar with no text or brand. */
export function WindowFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="overflow-hidden rounded-xl border border-line-strong bg-surface shadow-[0_18px_40px_-24px_rgba(0,0,0,0.45)]">
      <div aria-hidden="true" className="flex h-6 items-center gap-1.5 border-b border-line bg-surface px-3">
        <span className="size-1.5 rounded-full bg-line-strong" />
        <span className="size-1.5 rounded-full bg-line-strong" />
        <span className="size-1.5 rounded-full bg-line-strong" />
      </div>
      {children}
    </div>
  );
}

/** Phone screenshot with a slim rounded bezel; no notch, buttons or brand. */
export function PhoneFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-[1.6rem] border border-line-strong bg-surface p-1 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.45)]">
      <div className="overflow-hidden rounded-[1.25rem]">{children}</div>
    </div>
  );
}
