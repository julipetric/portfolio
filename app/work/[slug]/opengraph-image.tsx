import { notFound } from "next/navigation";
import { site } from "@/content/site";
import { OG_CONTENT_TYPE, OG_SIZE, renderCard } from "../../_og/card";

export const dynamic = "force-static";
export const dynamicParams = false;
export const alt = `${site.name}, case study`;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export function generateStaticParams() {
  return site.work.cases.map((c) => ({ slug: c.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = site.work.cases.find((c) => c.slug === slug);
  if (!study) notFound();
  return renderCard({
    kicker: study.kind,
    headline: study.title,
    headlineSize: study.title.length > 20 ? 120 : 200,
    sub: `${site.name}, Full-Stack Engineer`,
    footer: new URL(site.url).host,
  });
}
