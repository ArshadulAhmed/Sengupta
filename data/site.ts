export const publicSite = process.env.SITE_PUBLIC === "true";
const value = process.env.SITE_URL?.trim();
const siteUrl = value ? new URL(value) : undefined;
if (publicSite && (!siteUrl || siteUrl.protocol !== "https:" || siteUrl.pathname !== "/" || siteUrl.search || siteUrl.hash || siteUrl.username || siteUrl.password)) {
  throw new Error("Public mode requires an approved HTTPS root SITE_URL.");
}
export const canonicalUrl = publicSite ? siteUrl?.origin : undefined;
