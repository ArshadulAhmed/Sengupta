import type { MetadataRoute } from "next";
import { canonicalUrl, publicSite } from "../data/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return publicSite && canonicalUrl ? [{ url: canonicalUrl + "/" }] : [];
}
