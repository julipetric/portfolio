import { OG_CONTENT_TYPE, OG_SIZE } from "./_og/card";
import { renderSiteCard, siteCardAlt } from "./_og/site-card";

export const dynamic = "force-static";
export const alt = siteCardAlt;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default renderSiteCard;
