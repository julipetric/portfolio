import { site } from "@/content/site";
import { renderCard } from "./card";

export const siteCardAlt = `${site.name}, Full-Stack Engineer`;

export function renderSiteCard() {
  return renderCard({
    kicker: site.hero.location,
    headline: site.name,
    headlineSize: 270,
    sub: "Full-Stack Engineer",
    footer: new URL(site.url).host,
  });
}
